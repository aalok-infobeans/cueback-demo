/* eslint-disable camelcase */
/* eslint-disable prefer-destructuring */
const AmazonS3URI = require('amazon-s3-uri');
const { Op } = require('sequelize');

const { invokeLambda } = require('../../../services/lambda/lambda');
const { mapDataToCronJobResponse } = require('../../../core/mediaUtils');
const BaseUseCase = require('../../BaseUseCase');
const { Media } = require('../../../models');
const Role = require('../../../common/enumerations/Role');
const MediaType = require('../../../common/enumerations/MediaType');
const { envData } = require('../../../config/config');
const { deleteObjectFromS3 } = require('../../../services/s3/s3');

const { S3_MEDIA_BUCKET, LAMBDA_FUNCTION_NAME_MEDIA_HANDLER } = envData;

module.exports = class ProcessedMediaUseCase extends BaseUseCase {
  constructor(request, response, media) {
    super(request, response);
    this.media = media;
    this.logger = this.logger.getContext('', {
      file: 'ProcessedMediaUseCase.js',
    });
  }

  async triggerLambda(params) {
    try {
      const lambdaResponse = await invokeLambda(params);
      return lambdaResponse;
    } catch (error) {
      this.logger.info(`Error thrown from AWS lambda : ${error}`);
      throw new Error(error);
    }
  }

  async updateMediaInDB(
    mediaPath,
    cron_process_info,
    cron_process_description,
    mediaName,
    metadata,
    mediaId
  ) {
    try {
      const isMediaUpdate = await this.media.update(
        {
          media_path: mediaPath,
          cron_process_info,
          cron_process_description,
          media_name: mediaName,
          metadata,
          is_processed: true,
        },
        {
          where: { id: +mediaId },
        }
      );
      return isMediaUpdate;
    } catch (error) {
      this.logger.error(
        'Error occurred in updateMediaInDB of ProcessedMediaUseCase::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  async getUnprocessedMediaFromDb() {
    const dbResponse = await this.media.findAll({
      where: {
        is_processed: false,
        is_deleted: false,
        processing_failed_reason: {
          [Op.is]: null,
        },
      },
    });
    return dbResponse;
  }

  extractAwsS3Uri(mediaPathUri) {
    try {
      const { bucket, key } = AmazonS3URI(mediaPathUri);
      return { bucket, key };
    } catch (error) {
      this.logger.error(` ${mediaPathUri} It is not a valid S3 uri::`);
      this.logger.error(error.stack);
      throw error;
    }
  }

  async mapData(body) {
    const {
      bucket,
      key,
      memoryID,
      isBlackAndWhite,
      uploadedBy,
      colorise,
      mediaID,
      tempUrl,
    } = body;
    const lambdaName = LAMBDA_FUNCTION_NAME_MEDIA_HANDLER;
    let mappedData;

    const destinationBucketName = S3_MEDIA_BUCKET;
    const data = JSON.stringify({
      bucket,
      key,
      mediaID,
      colorise,
      isBlackAndWhite,
      memoryID,
      destinationBucketName,
    });
    this.logger.info(
      `Invoking AWS lambda ${lambdaName} for mediaId: ${mediaID} and memoryId: ${memoryID}`
    );

    let lambdaResponse;

    lambdaResponse = await this.triggerLambda({
      FunctionName: lambdaName,
      Payload: JSON.stringify(data),
    });

    lambdaResponse = JSON.parse(lambdaResponse.Payload);
    if (lambdaResponse.statusCode == 200 && lambdaResponse.body) {
      this.logger.info(
        `Successful response from AWS lambda for mediaId: ${mediaID} and memoryId: ${memoryID}`
      );
      mappedData = {
        type: 'memory',
        cron_process_info: `Media Id ${mediaID} for Memory Id ${memoryID}`,
        content_id: memoryID,
        media_order: 1,
        is_black_n_white_image: isBlackAndWhite,
        uploaded_by: uploadedBy,
        is_deleted: false,
        media_path: '',
        cron_process_description: '',
        file_type: '',
        metadata: '',
        media_name: '',
        mediaID,
        originalUrl: '',
        tempUrl: '',
      };
      lambdaResponse = JSON.parse(lambdaResponse.body);
      let thumbUrlArray;
      const thumbUrlObject = {};
      switch (lambdaResponse.contentType) {
        case MediaType.Image:
          mappedData.media_name = `${mediaID}.jpg`;
          thumbUrlArray = lambdaResponse.thumbUrl;
          for (let i = 0; i < thumbUrlArray.length; i += 1) {
            const currKeys = Object.keys(thumbUrlArray[i]);
            thumbUrlObject[currKeys[0]] = thumbUrlArray[i][currKeys[0]];
          }
          mappedData.media_path = JSON.stringify(thumbUrlObject);
          mappedData.cron_process_description =
            'Image data, thumbnails generated and stored in S3, original stored in Glacier';
          mappedData.file_type = MediaType.Image;
          mappedData.metadata = `thumbnails : ${Object.keys(
            thumbUrlObject
          )}, original(glacier key)  : ${mappedData.media_name}`;
          mappedData.originalUrl = lambdaResponse.originalImageUrl;
          mappedData.tempUrl = tempUrl;
          break;

        case MediaType.Pdf:
          mappedData.media_name = `${mediaID}.pdf`;
          mappedData.media_path = JSON.stringify({
            800: lambdaResponse.thumbUrl,
          }); // pdfs are always converted in thumbnails of 800px
          mappedData.cron_process_description =
            'pdf data, thumbnails and original both stored in S3';
          mappedData.file_type = MediaType.Pdf;
          mappedData.metadata = `thumbnail : ${lambdaResponse.thumbUrl}, original  : ${lambdaResponse.pdfUrl}`;
          mappedData.originalUrl = lambdaResponse.originalPdfUrl;
          mappedData.tempUrl = tempUrl;
          break;

        case MediaType.Audio:
          mappedData.media_name = lambdaResponse.mp3Url.split('/').pop();
          mappedData.media_path = JSON.stringify({ original: '' });
          mappedData.originalUrl = lambdaResponse.mp3Url;
          mappedData.cron_process_description =
            'Audio data, mp3 generated and stored in S3';
          mappedData.file_type = MediaType.Audio;
          mappedData.metadata = `AudioUrl : ${lambdaResponse.mp3Url}`;
          break;

        default:
          throw new Error('Unknown media type returned from lambda');
      }
    } else {
      // lambda does not return any body when it encounters a different media type than images, pdfs and audio
      if (!lambdaResponse.body) {
        this.logger.info(
          `Nothing received from AWS lambda: check for mediaId ${mediaID} and memoryId ${memoryID}`
        );
        return {
          status: 'FAILURE',
          body: `Nothing received from AWS lambda: check for mediaId ${mediaID} and memoryId ${memoryID}`,
        };
      }
      // lambda returns a body when it encounters an error
      // we can propogate that further
      this.logger.info(
        `Error thrown from AWS lambda : ${lambdaResponse.body} for mediaId ${mediaID} and memoryId ${memoryID}`
      );
      return {
        status: 'FAILURE',
        body: lambdaResponse.body,
      };
    }
    this.logger.info(
      `Lambda processing completed succuessfully for mediaId ${mediaID} and memoryId ${memoryID}`
    );
    return {
      status: 'SUCCESS',
      body: mappedData,
    };
  }

  async execute() {
    let msgCode;
    // get all unprocessed media from db
    const unprocessedMediaRecords = await this.getUnprocessedMediaFromDb();

    // call lambda to upload media to aws s3
    let responseData = [];
    try {
      for (let i = 0; i < unprocessedMediaRecords.length; i += 1) {
        try {
          this.logger.info(
            `Media processing started for mediaId ${unprocessedMediaRecords[i].dataValues.id} and memoryId ${unprocessedMediaRecords[i].dataValues.content_id}`
          );
          const originalUrl = JSON.parse(
            unprocessedMediaRecords[i].dataValues.media_path
          ).original;

          // validate that the original URL is an amazonaws url.
          if (originalUrl.includes('amazonaws')) {
            const { bucket, key } = this.extractAwsS3Uri(originalUrl);

            /* eslint-disable no-await-in-loop */
            const mappedResponse = await this.mapData({
              bucket,
              key,
              memoryID: unprocessedMediaRecords[i].dataValues.content_id,
              isBlackAndWhite: false,
              uploadedBy: unprocessedMediaRecords[i].dataValues.uploaded_by,
              colorise: false,
              mediaID: unprocessedMediaRecords[i].dataValues.id,
              tempUrl: JSON.parse(
                unprocessedMediaRecords[i].dataValues.media_path
              ).original,
            });
            if (mappedResponse.status === 'SUCCESS') {
              // need to add original to media path so that there is always a 'original' key to media_path
              const mediaPath = JSON.parse(mappedResponse.body.media_path);
              mediaPath.original = mappedResponse.body.originalUrl;
              const updatedMediaPath = JSON.stringify(mediaPath);

              // update media_path with permanent path
              const isUpdateMediaData = await this.updateMediaInDB(
                updatedMediaPath,
                mappedResponse.body.cron_process_info,
                mappedResponse.body.cron_process_description,
                mappedResponse.body.media_name,
                mappedResponse.body.metadata,
                mappedResponse.body.mediaID
              );
              if (isUpdateMediaData && isUpdateMediaData[0] === 1) {
                responseData.push(mappedResponse);
              }

              // once procesesd, delete the media from temp bucket
              // await deleteObjectFromS3(bucket, key);
            } else {
              unprocessedMediaRecords[i].processing_failed_reason =
                mappedResponse.body ||
                `Lambda failed to process media for ${bucket} -  ${key}, with the error : ${mappedResponse.body}`;
              await unprocessedMediaRecords[i].save();
              this.logger.info(
                `Lambda failed to process media for ${bucket} -  ${key}, with the error : ${mappedResponse.body}`
              );
              this.logger.info(
                `No Database entry was made for ${bucket} -  ${key}, mediaId : ${unprocessedMediaRecords[i].dataValues.id} not updated`
              );
              responseData.push({ error: mappedResponse.body });
            }
          } else {
            unprocessedMediaRecords[
              i
            ].processing_failed_reason = `Lambda failed to process media for ${originalUrl}, with the error : ${originalUrl} is not an amazonaws url`;
            await unprocessedMediaRecords[i].save();
            this.logger.info(
              `Lambda failed to process media for ${originalUrl}, with the error : ${originalUrl} is not an amazonaws url`
            );
            this.logger.info(`No Database entry was made for ${originalUrl}`);
            responseData.push({
              error: `${originalUrl} is not an amazonaws url`,
            });
          }
          this.logger.info(
            `Media processing completed for mediaId ${unprocessedMediaRecords[i].dataValues.id} and memoryId ${unprocessedMediaRecords[i].dataValues.content_id}`
          );
        } catch (error) {
          this.logger.error(
            `Error occured in processing media for mediaId ${unprocessedMediaRecords[i].dataValues.id} and memoryId ${unprocessedMediaRecords[i].dataValues.content_id}`
          );
          this.logger.error(error.message);
          this.logger.error(error.stack);
          responseData.push({ error: error.message });
        }
      }

      responseData = await mapDataToCronJobResponse(responseData);
      if (!Object.keys(responseData).length) {
        msgCode = 'NO_UNPROCESSED_MEDIA';
      } else {
        msgCode = 'MEDIA_PROCESSING_UPDATED';
      }
      return { data: responseData, msgCode };
    } catch (error) {
      this.logger.error('Error occurred in ProcessedMediaUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new ProcessedMediaUseCase(request, response, Media);
    return useCase;
  }
};
