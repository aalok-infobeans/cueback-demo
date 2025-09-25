/* eslint-disable no-continue */
/* eslint-disable no-await-in-loop */
const { Op } = require('sequelize');
const { Memory } = require('../models');
const { callMediaService } = require('../core/serviceCallUtils');
const AppType = require('../common/enumerations/AppType');
const Platform = require('../common/enumerations/PlatformType');
const env = require('../config/config');
const contextLogger = require('../core/logger');
const { encodeSequenceIDToHashID } = require('../core/hashidUtils');

const logger = contextLogger.getContext('', {
  file: 'ReplaceImageUrlsWithMediaEndpointForAllMemoriesForMigratedUsers.js',
});

const {
  INTERNAL_CALL_USERNAME,
  INTERNAL_CALL_PASSWORD,
  MEDIA_SERVICE_API_HOSTNAME,
} = env.envData;

/*
 * The command to run this script is 'node ./scripts/ReplaceImageUrlsWithMediaEndpointForAllMemoriesForMigratedUsers.js'
 * the REASON for this script is :
 * in case of failure of cron job, the media is processed but
 * the memory is not updated with the processed media urls.
 * This script will update the memory with the processed media urls.
 */
class ReplaceImageUrlsWithMediaEndpointForAllMemoriesForMigratedUsers {
  constructor(memory) {
    this.memory = memory;
  }

  async getMigratedMemories() {
    const memories = await this.memory.findAll({
      where: {
        default_description: {
          [Op.ne]: null,
        },
        id: {
          [Op.gt]: 18664,
        },
      },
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
    const allMemories = await this.getMigratedMemories();

    // filter out all memories which do not have any image in the description
    // since media column is null for memories without images as well.
    const memories = allMemories.filter((memory) => {
      return memory.description && memory.description.includes('image');
    });
    const memoryIds = memories.map((memory) => memory.id);

    // We should have only those memories which have images in description and are unprocessed.
    // Step 2: For each memory, get the processed media urls from the media table
    const report = []; // Initialize an empty report array
    let updatedMemories = 0;
    logger.info(`Total number of memories to be updated: ${memories.length}`);
    for (let i = 0; i < memoryIds.length; i += 1) {
      try {
        const processedMediaResponse = await this.getMedia(memoryIds[i]);

        const memory = memories[i];
        let { description } = memory;
        const imagesFromMemory =
          await this.extractImageUrlsFromMemoryDescription(
            JSON.parse(description)
          );
        const imagesFromMedia = await this.extractImageUrlsFromMediaResponse(
          processedMediaResponse
        );

        if (imagesFromMemory.length === imagesFromMedia.length) {
          for (let j = 0; j < imagesFromMemory.length; j += 1) {
            description = description.replace(
              imagesFromMemory[j],
              imagesFromMedia[j]
            );
          }

          // Update the memory table using the memoryID
          await this.memory.update(
            {
              description,
              updated_at: memories[i].updated_at,
            },
            {
              where: { id: memoryIds[i] },
              silent: true,
            }
          );

          report.push({
            memoryId: memoryIds[i],
            isUpdated: true,
            notUpdatedReason: null,
          });
          updatedMemories += 1;
        } else {
          report.push({
            memoryId: memoryIds[i],
            isUpdated: false,
            notUpdatedReason: 'Size mismatch between memory and media images',
          });
        }
      } catch (error) {
        report.push({
          memoryId: memoryIds[i],
          isUpdated: false,
          notUpdatedReason: `Error: ${error.message}`,
        });
      }
      logger.info(
        `Memory ID: ${report[i].memoryId}, Update Status: ${
          report[i].isUpdated ? 'Updated' : 'Not Updated'
        }, Reason: ${report[i].notUpdatedReason}`
      );
    }

    logger.info(`Total number of memories updated: ${updatedMemories}`);
    logger.info(`Detailed report : ${JSON.stringify(report)}`);
  }

  static create() {
    const service =
      new ReplaceImageUrlsWithMediaEndpointForAllMemoriesForMigratedUsers(
        Memory
      );
    return service;
  }
}

const instance =
  ReplaceImageUrlsWithMediaEndpointForAllMemoriesForMigratedUsers.create();
instance.execute();
