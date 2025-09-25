/* eslint-disable no-await-in-loop */
/* eslint-disable no-restricted-syntax */
/* eslint-disable no-param-reassign */
const { Op } = require('sequelize');
const { Media } = require('../models');
const contextLogger = require('../core/logger');
const { envData } = require('../config/config');
const { encodeSequenceIDToHashID } = require('../core/hashidUtils');

const { S3_MEDIA_BUCKET } = envData;
const logger = contextLogger.getContext('', {
  file: 'AddOriginalKeyToMediaPath.js',
});

/**
 * Run once only
 * This script will add the original key to the media_path
 * The command to run this script is::  'node ./scripts/AddOriginalKeyToMediaPath.js'
 */
class AddOriginalKeyToMediaPath {
  constructor(media) {
    this.media = media;
  }

  // get all records which does not have original key in media_path
  // and the file_type is image
  async getAllMediaWhichDoesNotHaveOriginalKey() {
    const records = await this.media.findAll({
      where: {
        media_path: {
          [Op.notLike]: '%"original"%',
        },
        file_type: 'image',
      },
    });

    return records;
  }

  async execute() {
    try {
      const records = await this.getAllMediaWhichDoesNotHaveOriginalKey();
      const updatedIds = [];
      for (const record of records) {
        const mediaJson = JSON.parse(record.media_path);
        mediaJson.original = `https://${S3_MEDIA_BUCKET}.s3.amazonaws.com/${record.content_id}/${record.id}/images/${record.media_name}`;
        const updatedMediaPath = JSON.stringify(mediaJson);

        await this.media.update(
          { media_path: updatedMediaPath },
          { where: { id: record.id } }
        );
        updatedIds.push(record.id);
      }

      logger.info(`Total records updated: ${updatedIds.length}`);
      logger.info(`Updated record IDs: ${updatedIds.join(', ')}`);
    } catch (error) {
      logger.error(
        ' Error occurred in the AddOriginalKeyToMediaPath.execute ::'
      );
      logger.error(error.stack);
      throw error;
    }
  }

  static create() {
    const service = new AddOriginalKeyToMediaPath(Media);
    return service;
  }
}

const instance = AddOriginalKeyToMediaPath.create();
instance.execute();
