/* eslint-disable camelcase */
/* eslint-disable no-await-in-loop */
/* eslint-disable no-restricted-syntax */
/* eslint-disable guard-for-in */
const AppType = require('../../common/enumerations/AppType');
const Platform = require('../../common/enumerations/PlatformType');
const contextLogger = require('../../core/logger');
const { callMediaService } = require('../../core/serviceCallUtils');
const { Memory } = require('../../models');

const logger = contextLogger.getContext('', {
  file: 'ProcessMediaService.js',
});

module.exports = class ProcessMediaService {
  constructor(memory) {
    this.memory = memory;
  }

  // calls processMedia endpoint, which invokes the lambda and updates the media table
  async callProcessMediaEndpoint() {
    const processMediaEndpoint = '/v1/media/processMedia';
    try {
      const updatedMemories = await callMediaService({
        endPoint: processMediaEndpoint,
        headers: { apptype: AppType.MicroService, platform: Platform.Other },
        methodName: 'GET',
      });

      // in case of successful response. Return the memory ids of processed media
      if (updatedMemories.code === 200) {
        return updatedMemories.data;
      }

      // in case of unsuccessful respons, throw a new error.
      throw new Error(
        `Did not recieve successful response from media service from processMedia call. Error : ${JSON.stringify(
          updatedMemories
        )}`
      );
    } catch (error) {
      logger.error(
        'Error occurred in processMediaEndpoint during Media Service call ::'
      );
      logger.error(JSON.stringify(error.stack));
      throw error;
    }
  }

  async execute() {
    try {
      logger.info(
        `ProcessMediaCron - Call the processMedia endpoint to process media and update media table`
      );
      await this.callProcessMediaEndpoint();
      logger.info(
        `ProcessMediaCron - Finished successfully, check media-service logs for more details`
      );
    } catch (error) {
      logger.error('Error occurred in ProcessMediaService:execute() ::');
      logger.error(error.stack);
      throw error;
    }
  }

  static create() {
    const service = new ProcessMediaService(Memory);
    return service;
  }
};
