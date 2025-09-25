/* eslint-disable no-restricted-syntax */
/* eslint-disable no-await-in-loop */
const AWS = require('aws-sdk');
const { Op } = require('sequelize');
const fs = require('fs');
const path = require('path');
const contextLogger = require('../core/logger');
const { Media } = require('../models'); // Import your Media model
const { envData } = require('../config/config');

const { S3_MIGRATED_BUCKET } = envData;
const s3 = new AWS.S3();

const logger = contextLogger.getContext('', {
  file: 'UpdateMediaGCPUrlsToAWSUrlsForMigration.js',
});

class UpdateMediaGCPUrlsToAWSUrlsForMigration {
  constructor(media) {
    this.media = media;
    this.report = [];
  }

  async verifyInS3(key) {
    const params = {
      Bucket: S3_MIGRATED_BUCKET,
      Key: key,
    };

    console.log('paramss=====>', params);
    try {
      await s3.headObject(params).promise();
      return true;
    } catch (error) {
       console.log('error=====>', error);
      logger.error(`File not found in S3: ${key}`, error);
      return false;
    }
  }

  async updateMediaPath(mediaItem, newPath) {
    try {
      const updatedMediaPath = JSON.parse(mediaItem.media_path);
      updatedMediaPath.original = newPath;
      await this.media.update(
        { media_path: JSON.stringify(updatedMediaPath) },
        {
          where: {
            id: mediaItem.id,
          },
        }
      );
      this.report.push({
        id: mediaItem.id,
        content_id: mediaItem.content_id,
        status: 'Updated successfully',
      });
      logger.info(
        `Media ID ${mediaItem.id}, Content ID ${mediaItem.content_id} updated successfully with path: ${newPath}`
      );
    } catch (error) {
      logger.error(`Failed to update media ID ${mediaItem.id}`, error);
      this.report.push({
        id: mediaItem.id,
        content_id: mediaItem.content_id,
        status: 'Update failed',
        error: error.message,
      });
    }
  }

  getFileNameFromMediaPath(mediaItem) {
    let filename = '';
    try {
      const mediaName = mediaItem.media_name;
      filename = `calpoly/mystory/${mediaName}`;
    } catch (error) {
      logger.error(`Failed to extract filename for ${mediaItem.id}`, error);
      this.report.push({
        id: mediaItem.id,
        content_id: mediaItem.content_id,
        status: 'Update failed',
        error: error.message,
      });
    }
    return decodeURIComponent(filename);
  }

  async execute() {
    try {
      const mediaItems = await this.media.findAll({
        where: {
          media_path: {
            [Op.like]: '%storage.googleapis.com%',
          },
          id: {
            [Op.gt]: 42062,
          },
        },
      });
      if (mediaItems.length === 0) {
        logger.info('No records found to update');
        return;
      }
      logger.info(`Total number of records to update: ${mediaItems.length}`);
      for (const mediaItem of mediaItems) {
        const filename = this.getFileNameFromMediaPath(mediaItem);
        if (filename && (await this.verifyInS3(filename))) {
          const newPath = `https://${S3_MIGRATED_BUCKET}.s3.amazonaws.com/${filename}`;
          await this.updateMediaPath(mediaItem, newPath);
        } else {
          this.report.push({
            id: mediaItem.id,
            content_id: mediaItem.content_id,
            status: 'Not updated',
            error: `File ${filename} not found in S3 bucket`,
          });
          logger.warn(
            `File ${filename} not found in S3 for media ID ${mediaItem.id}, content ID ${mediaItem.content_id}`
          );
        }
      }
      const successfulUpdates = this.report.filter(
        (item) => item.status === 'Updated successfully'
      );
      logger.info(`Total number of records to update: ${mediaItems.length}`);
      logger.info(
        `Total records updated successfully: ${successfulUpdates.length}`
      );

      // write report to file
      const reportString = JSON.stringify(this.report, null, 2);
      const directoryPath = path.join(__dirname, 'reports');
      const logFilePath = path.join(
        directoryPath,
        'UpdateMediaGCPUrlsToAWSUrlsForMigration_log.txt'
      );
      if (!fs.existsSync(directoryPath)) {
        fs.mkdirSync(directoryPath, { recursive: true });
      }
      fs.writeFile(logFilePath, reportString, (err) => {
        if (err) {
          logger.error('Error writing to log file:', err);
          return;
        }
        logger.info(`Report successfully written to ${logFilePath}`);
      });
    } catch (error) {
      logger.error('Error executing replacement script', error);
    }
  }

  static create() {
    const script = new UpdateMediaGCPUrlsToAWSUrlsForMigration(Media);
    return script;
  }
}

const script = UpdateMediaGCPUrlsToAWSUrlsForMigration.create();
script.execute();
