/* eslint-disable prefer-destructuring */
const { invokeLambda } = require('../../../services/lambda/lambda');
const Role = require('../../../common/enumerations/Role');
const BaseUseCase = require('../../BaseUseCase');
const { Media } = require('../../../models');
const MediaType = require('../../../common/enumerations/MediaType');

module.exports = class UploadMediaUseCase extends BaseUseCase {
  constructor(request, response, media) {
    super(request, response);
    this.media = media;
    this.logger = this.logger.getContext('', {
      file: 'UploadMediaUseCase.js',
    });
  }

  validate() {}

  async triggerLambda(params) {
    const lambdaResponse = await invokeLambda(params);
    return lambdaResponse;
  }

  async getMaxMediaID() {
    const maxMediaID = await this.media.max('id');
    return maxMediaID;
  }

  async storeMediaInDB(mappedResponse) {
    const dbResponse = await this.media.create(mappedResponse.body);
    return dbResponse;
  }

  async mapData(body) {
    const { bucket, key, memoryID, isBlackAndWhite, uploadedBy, colorise } =
      body;
    const lambdaName = 'mediaHandler';
    let mappedData;
    // media id is the 'id' column in DB table, we need to add this mediaID to the media we upload in S3.
    // 1) we fetch the largest media id from DB, and pass mediaID + 1 to lambda
    // 2) when the lambda creates a file, it'll use this new id to create file names.
    // 3) if the response from lambda is positive, we store a new row in db. The auto gen row id will match the names in S3 buckets.

    const maxMediaID = await this.getMaxMediaID();
    const data = JSON.stringify({
      bucket,
      key,
      mediaID: maxMediaID + 1,
      colorise,
      isBlackAndWhite,
      memoryID,
    });
    this.logger.info(`Invoking AWS lambda ${lambdaName}`);

    let lambdaResponse;
    try {
      lambdaResponse = await this.triggerLambda({
        FunctionName: lambdaName,
        Payload: JSON.stringify(data),
      });
    } catch (error) {
      this.logger.info(`Error thrown from AWS lambda : ${error}`);
      throw new Error(error);
    }

    lambdaResponse = JSON.parse(lambdaResponse.Payload);

    if (lambdaResponse.statusCode == 200) {
      this.logger.info(`Successful response from AWS lambda`);
      mappedData = {
        type: 'memory',
        cron_process_info: `Media Id ${
          maxMediaID + 1
        } for Memory Id ${memoryID}`,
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
      };
      lambdaResponse = JSON.parse(lambdaResponse.body);
      let thumbUrlArray;
      const thumbUrlObject = {};
      switch (lambdaResponse.contentType) {
        case MediaType.Image:
          mappedData.media_name = `${maxMediaID + 1}.jpg`;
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
          break;

        case MediaType.Pdf:
          mappedData.media_name = `${maxMediaID + 1}.pdf`;
          mappedData.media_path = lambdaResponse.thumbUrl;
          mappedData.cron_process_description =
            'pdf data, thumbnails and original both stored in S3';
          mappedData.file_type = MediaType.Pdf;
          mappedData.metadata = `thumbnail : ${lambdaResponse.thumbUrl}, original  : ${lambdaResponse.pdfUrl}`;
          break;

        case MediaType.Audio:
          mappedData.media_name = lambdaResponse.mp3Url.split('_')[2];
          mappedData.media_path = lambdaResponse.mp3Url;
          mappedData.cron_process_description =
            'Audio data, mp3 generated and stored in S3';
          mappedData.file_type = MediaType.Audio;
          mappedData.metadata = `Mp3 : ${lambdaResponse.mp3Url}`;
          break;

        default:
          throw new Error('unknown media type from lambda');
      }
    } else {
      this.logger.info(`Error thrown from AWS lambda : ${lambdaResponse.body}`);
      return {
        status: 'FAILURE',
        body: lambdaResponse.body,
      };
    }
    return {
      status: 'SUCCESS',
      body: mappedData,
    };
  }

  async execute() {
    const { body, headers } = this.request;
    const loggedInUser = this.request.user;
    await this.authorize(
      [Role.Alumni, Role.Superadmin, Role.Supervisor],
      loggedInUser,
      headers
    );
    const responseData = [];
    try {
      for (let i = 0; i < body.media.length; i += 1) {
        /* eslint-disable no-await-in-loop */
        const mappedResponse = await this.mapData({
          bucket: body.bucket,
          key: body.media[i].key,
          memoryID: body.memoryID,
          isBlackAndWhite: body.media[i].isBlackAndWhite,
          uploadedBy: body.uploadedBy,
          colorise: body.media[i].colorise,
        });
        if (mappedResponse.status === 'SUCCESS') {
          mappedResponse.body.is_content_media = true;
          const mediaData = await this.storeMediaInDB(mappedResponse);
          this.logger.info(
            `Create Media Data :: ${JSON.stringify(mediaData)} `
          );
          responseData.push(mediaData);
        } else {
          this.logger.info(
            `Lambda failed to process media for ${body.bucket} -  ${body.media[i].key}, with the error : ${mappedResponse.body}`
          );
          this.logger.info(
            `No Database entry was made for ${body.bucket} -  ${body.media[i].key}`
          );
          responseData.push({ error: mappedResponse.body });
        }
      }

      return { data: responseData, msgCode: 'MEDIA_PROCESSED' };
    } catch (error) {
      this.logger.error('Error occurred in UploadMediaUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new UploadMediaUseCase(request, response, Media);
    return useCase;
  }
};
