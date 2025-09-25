require('dotenv').config();
const AWS = require('aws-sdk');
const BaseUseCase = require('../../BaseUseCase');
const { Media } = require('../../../models');
const { envData } = require('../../../config/config');

const { AWS_REGION, ENVIRONMENT } = process.env;
const { S3_MEDIA_BUCKET, S3_UNPROCESSED_MEDIA_BUCKET } = envData;
const Role = require('../../../common/enumerations/Role');
const AppType = require('../../../common/enumerations/AppType');

if (ENVIRONMENT == 'development' || ENVIRONMENT == 'test') {
  const { AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY } = process.env;
  AWS.config.update({
    accessKeyId: AWS_ACCESS_KEY_ID,
    accessSecretKey: AWS_SECRET_ACCESS_KEY,
  });
}

const s3Client = new AWS.S3({ region: AWS_REGION });

module.exports = class DeleteMediaByContentIdUseCase extends BaseUseCase {
  constructor(request, response, media) {
    super(request, response);
    this.media = media;
    this.logger = this.logger.getContext('', {
      file: 'DeleteMediaByContentIdUseCase.js',
    });
  }

  validate() {}

  async deleteProcessedObjectsForContentId(sourceBucket, key) {
    const deleteErrors = [];
    try {
      const listParams = {
        Bucket: sourceBucket, // list all the objects from source bucket
        Prefix: `${key}/`, // which have current  contentId as prefix/folder name
      };
      const objects = await s3Client.listObjectsV2(listParams).promise();

      // if keycount is 0, there is no media to delete
      if (objects.KeyCount == 0) {
        return null;
      }

      for (let i = 0; i < objects.KeyCount; i += 1) {
        const deleteParams = {
          Bucket: sourceBucket,
          Key: objects.Contents[i].Key,
        };
        try {
          // eslint-disable-next-line no-await-in-loop
          await s3Client.deleteObject(deleteParams).promise();
        } catch (error) {
          deleteErrors.push({
            media: objects.Contents[i].Key,
            error: error.stack,
          });
        }
      }
    } catch (error) {
      this.logger.error('Error occurred in s3 deletion for processed media::');
      this.logger.error(error.stack);
      throw error;
    }
    return { deleteErrors }; // For unit tests.
  }

  async deleteUnProcessedObjectsForContentId(sourceBucket, key) {
    const deleteErrors = [];
    try {
      const deleteParams = {
        Bucket: sourceBucket,
        Key: key,
      };
      try {
        // eslint-disable-next-line no-await-in-loop
        await s3Client.deleteObject(deleteParams).promise();
      } catch (error) {
        deleteErrors.push({
          media: key,
          error: error.stack,
        });
      }
    } catch (error) {
      this.logger.error(
        'Error occurred in s3 deletion for unprocessed media::'
      );
      this.logger.error(error.stack);
      throw error;
    }
    return { deleteErrors }; // For unit tests.
  }

  async fetchMediaFromDb(contentID) {
    try {
      const mediaData = await this.media.findAll({
        where: { content_id: contentID },
      });

      return mediaData;
    } catch (error) {
      this.logger.error(
        'Error occurred in fetchMediaFromDb of DeleteMediaByContentIdUseCase::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  async deleteMediaFromDb(contentID) {
    try {
      const isMediaDelete = await this.media.destroy({
        where: { content_id: +contentID },
      });
      return isMediaDelete;
    } catch (error) {
      this.logger.error(
        'Error occurred in deleteMediaFromDb of DeleteMediaByContentIdUseCase::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    const { contentID } = this.request.params;
    const { headers } = this.request;
    if (headers.apptype != AppType.MicroService) {
      const loggedInUser = this.request.user;
      await this.authorize(
        [Role.Alumni, Role.Superadmin, Role.Supervisor],
        loggedInUser,
        headers
      );
    }

    try {
      let msgCode;
      let isProcessedDeleted = false;
      // Fetch media to identify if it is processed of unprocessed media.
      const mediaData = await this.fetchMediaFromDb(contentID);
      // promise.all()
      mediaData.map(async (media) => {
        // if the processed media is already deleted (bulk delete with contentID) then we don't need to delete it again.
        if (media.is_processed === true && isProcessedDeleted === false) {
          // call delete processed media
          await this.deleteProcessedObjectsForContentId(
            S3_MEDIA_BUCKET,
            contentID
          );
          // mark the deletion of processed media as true
          isProcessedDeleted = true;
        } else {
          // call delete unprocessed media
          const mediaPathUrl = JSON.parse(media.media_path).original;
          const lastIndex = mediaPathUrl.lastIndexOf('/');
          const mediaKey = mediaPathUrl.substring(lastIndex + 1);
          await this.deleteUnProcessedObjectsForContentId(
            S3_UNPROCESSED_MEDIA_BUCKET,
            mediaKey
          );
        }
      });

      // delete media from the database
      const deletedRecords = await this.deleteMediaFromDb(contentID);

      if (deletedRecords > 0) {
        msgCode = 'MEDIA_DELETED';
      } else {
        msgCode = 'NO_MATCHING_MEDIA';
      }

      return { msgCode };
    } catch (error) {
      this.logger.error('Error occurred in DeleteMediaByContentIdUseCase :: ');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new DeleteMediaByContentIdUseCase(request, response, Media);
    return useCase;
  }
};
