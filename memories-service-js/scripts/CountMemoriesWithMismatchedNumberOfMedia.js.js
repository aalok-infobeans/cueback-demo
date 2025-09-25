/* eslint-disable no-continue */
/* eslint-disable no-await-in-loop */
const { Memory } = require('../models');
const { callMediaService } = require('../core/serviceCallUtils');
const AppType = require('../common/enumerations/AppType');
const Platform = require('../common/enumerations/PlatformType');
const env = require('../config/config');
const contextLogger = require('../core/logger');
const { encodeSequenceIDToHashID } = require('../core/hashidUtils');

const logger = contextLogger.getContext('', {
  file: 'CountMemoriesWithMismatchedNumberOfMedia.js',
});

const {
  INTERNAL_CALL_USERNAME,
  INTERNAL_CALL_PASSWORD,
  MEDIA_SERVICE_API_HOSTNAME,
} = env.envData;

/*
 * The command to run this script is 'node ./scripts/CountMemoriesWithMismatchedNumberOfMedia.js'
 */
class CountMemoriesWithMismatchedNumberOfMedia {
  constructor(memory) {
    this.memory = memory;
  }

  async getMemories() {
    const memories = await this.memory.findAll({
      attributes: ['id', 'description', 'updated_at'],
    });
    return memories;
  }

  async extractImageUrlsFromMemoryDescription(doc) {
    const images = [];

    function extractImagesFromContent(content) {
      content.forEach((item) => {
        if (item.type === 'image' && item.attrs && item.attrs.src) {
          images.push(item.attrs.src);
        }
        if (item.content) {
          extractImagesFromContent(item.content);
        }
      });
    }

    if (doc && doc.content) {
      extractImagesFromContent(doc.content);
    }

    return images;
  }

  async extractImageUrlsFromMediaResponse(data) {
    const images = [];
    if (data && data.images) {
      data.images.forEach((image) => {
        const imageID = encodeSequenceIDToHashID(image.id);
        images.push(`${MEDIA_SERVICE_API_HOSTNAME}/api/v1/media/${imageID}`);
      });
    }
    return images;
  }

  async getMedia(contentId) {
    // call media service to get the processed media for the memory
    const getMediaByContentIdEndpoint = `/v1/media/content/${contentId}`;
    try {
      const processedMedia = await callMediaService({
        endPoint: getMediaByContentIdEndpoint,
        headers: {
          apptype: AppType.MicroService,
          platform: Platform.Other,
          username: INTERNAL_CALL_USERNAME,
          password: INTERNAL_CALL_PASSWORD,
        },
        methodName: 'GET',
      });
      if (processedMedia.code === 200) {
        return processedMedia.data;
      }
    } catch (error) {
      logger.error(
        `Error occurred in getProcessedMediaUrls during Media Service call :: ${error.stack}`
      );
    }
    return null;
  }

  async execute() {
    // Step 1: Get all memories
    const allMemories = await this.getMemories();
    const memories = allMemories.filter((memory) => {
      return memory.description && memory.description.includes('image');
    });
    const memoryIds = memories.map((memory) => memory.id);
    const report = [];
    let totalNumberOfMemoriesMismatched = 0;
    for (let i = 0; i < memoryIds.length; i += 1) {
      try {
        const processedMediaResponse = await this.getMedia(memoryIds[i]);

        const memory = memories[i];
        const { description } = memory;
        const imagesFromMemory =
          await this.extractImageUrlsFromMemoryDescription(
            JSON.parse(description)
          );
        const imagesFromMedia = await this.extractImageUrlsFromMediaResponse(
          processedMediaResponse
        );

        if (imagesFromMemory.length !== imagesFromMedia.length) {
          totalNumberOfMemoriesMismatched += 1;
          report.push({
            memoryId: memoryIds[i],
            memoryDescription: description,
            mediaUrlsFromMemoryDescription: imagesFromMemory,
            mediaUrlsFromMediaTable: imagesFromMedia,
          });
        }
      } catch (error) {
        logger.info('Error occurred for memory id: ', memoryIds[i]);
        logger.error(error.stack);
      }
    }

    logger.info(
      `Total number of memories mismatched: ${totalNumberOfMemoriesMismatched}`
    );
    logger.info(`Detailed report :${JSON.stringify(report)}`);
  }

  static create() {
    const service = new CountMemoriesWithMismatchedNumberOfMedia(Memory);
    return service;
  }
}

const instance = CountMemoriesWithMismatchedNumberOfMedia.create();
instance.execute();
