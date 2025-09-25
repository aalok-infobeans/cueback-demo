const HttpError = require('standard-http-error');
const axios = require('axios');
const contextLogger = require('../../../core/logger');
const { envData } = require('../../../config/config');
const { Media } = require('../../../models');
const {
  mapDbMediaData,
  getMemoriesSharedUsersList,
} = require('../../../core/mediaUtils');
const { getObjectFromS3Url } = require('../../../services/s3/s3');
const {
  encodeSequenceIDToHashID,
  decodeHashIDToSequenceID,
} = require('../../../core/hashidUtils');

const { S3_MEDIA_BUCKET, CLOUDFRONT_URL, S3_UNPROCESSED_MEDIA_BUCKET } =
  envData;
const logger = contextLogger.getContext('', { file: 'config.js' });

module.exports = class GetMediaUseCase {
  constructor(request, response, media) {
    this.request = request;
    this.response = response;
    this.media = media;
  }

  async getMediaFromDB(mediaID) {
    const mediaObj = await this.media.findOne({
      where: { id: mediaID },
    });
    if (mediaObj) {
      return mapDbMediaData(mediaObj);
    }
    return null;
  }

  async isMediaAccessible(userID, contentID) {
    const encodedMemoryID = encodeSequenceIDToHashID(contentID);
    const usersMemorysharedWith = await getMemoriesSharedUsersList(
      encodedMemoryID
    );
    if (usersMemorysharedWith.includes(userID)) {
      return true;
    }
    return false;
  }

  // Fetch the image from cloud front  URL
  async getImageFromCloudFront(ObjectURL) {
    try {
      const response = await axios.get(ObjectURL, {
        responseType: 'arraybuffer',
      });
      logger.info('Image fetched successfully from cloudfront');

      return {
        Body: response.data,
        ContentType: response.headers['content-type'],
      }; // This will be the image data
    } catch (error) {
      logger.error('Error occurred in getImageFromCloudFront ::');
      logger.error(error.stack);
    }
  }

  async execute() {
    try {
      const { mediaID } = this.request.params;
      const [decodedMediaId] = decodeHashIDToSequenceID(mediaID);
      const { width } = this.request.query;
      const { userID } = this.request.body;

      // no auth for this endpoint.
      const media = await this.getMediaFromDB(decodedMediaId);
      if (!media) {
        throw new HttpError(404, this.request.t('NO_MATCHING_MEDIA'));
      }

      // check if the mediaType is image or not
      if (media.fileType !== 'image') {
        throw new HttpError(400, this.request.t('MEDIA_NOT_AN_IMAGE'));
      }

      // check access to media
      // isMediaAccessible calls the memories-service to check if the user has access to the memory's image
      // that call will be made only if the user is not the owner of the memory
      // or the first if condition returns false.
      // if (
      //   userID !== media.uploadedBy &&
      //   !(await this.isMediaAccessible(userID, media.contentId))
      // ) {
      //   throw new HttpError(401, this.request.t('UNAUTHORIZED'));
      // }

      // access checks completed.

      // check if the width exists in mediaPath json.
      // if it does, then fetch that width from s3
      // if it does not, then fetch the original image from s3
      let pathToFetch;
      if (media.mediaPath[width]) {
        // If the width exists as a key in mediaPath, use that path
        pathToFetch = media.mediaPath[width];
      } else if (media.mediaPath.original) {
        // Otherwise, use the original path
        pathToFetch = media.mediaPath.original;
      } else {
        // If neither exists, that means this record was not updated by new cron job or
        // AddOriginalKeyToMediaPath script. So, we create the S3 path manually.

        // pathToFetch = `https://${S3_MEDIA_BUCKET}.s3.amazonaws.com/${media.contentId}/${media.id}/images/${media.mediaName}`;
        // path to fetch image from cloud front
        pathToFetch = `https://${CLOUDFRONT_URL}/${media.contentId}/${media.id}/images/${media.mediaName}`;
      }
      const parts = pathToFetch.split('/');
      const domain = parts[2];

      if (domain === `${S3_MEDIA_BUCKET}.s3.amazonaws.com`) {
        pathToFetch = `https://${CLOUDFRONT_URL}/${media.contentId}/${media.id}/images/${media.mediaName}`;
      }

      const tempBucketURL = `${S3_UNPROCESSED_MEDIA_BUCKET}.s3.amazonaws.com`;
      let imageObject;
      if (domain === tempBucketURL) {
        // Get images from the temp S3 bucket
        imageObject = await getObjectFromS3Url(pathToFetch);
        if (!imageObject) {
          throw new HttpError(404, this.request.t('NO_MATCHING_MEDIA_IN_S3'));
        }
      } else {
        // Get images from the cloud front
        imageObject = await this.getImageFromCloudFront(pathToFetch);
        if (!imageObject) {
          throw new HttpError(404, this.request.t('NO_MATCHING_MEDIA_IN_S3'));
        }
      }
      this.response.set('Content-Type', imageObject.ContentType);
      this.response.set('Cross-Origin-Resource-Policy', 'cross-origin');
      this.response.send(imageObject.Body);
    } catch (error) {
      // console.log('error====>', error);
      logger.error('Error occurred in GetMediaUseCase ::');
      logger.error(error.stack);
      const message = error.message || error.statusMessage;
      const code =
        error.code || error.statusCode ? error.code || error.statusCode : 400;
      const data = { code, message };
      this.response.status(code >= 100 && code < 600 ? code : 500).json(data);
    }
  }

  static create(request, response) {
    const useCase = new GetMediaUseCase(request, response, Media);
    return useCase;
  }
};
