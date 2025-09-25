/* eslint-disable camelcase */
/* eslint-disable no-await-in-loop */

const { Op } = require('sequelize');
const { Memory } = require('../../models');
const contextLogger = require('../../core/logger');
const AppType = require('../../common/enumerations/AppType');
const Platform = require('../../common/enumerations/PlatformType');
const MemoryStatus = require('../../common/enumerations/MemoryStatusType');

const {
  callMemoryService,
  callUserService,
} = require('../../core/serviceCallUtils');
const { envData } = require('../../config/config');
const { encodeSequenceIDToHashID } = require('../../core/hashidUtils');

const { CACHE_PREFIX, INTERNAL_CALL_USERNAME, INTERNAL_CALL_PASSWORD } =
  envData;
const headersObj = {
  username: INTERNAL_CALL_USERNAME,
  password: INTERNAL_CALL_PASSWORD,
  apptype: AppType.MicroService,
  platform: Platform.Other,
};
const redisKey = `${CACHE_PREFIX}-Memories`;
const redisKeyForUser = `${CACHE_PREFIX}-Users`;

const {
  setDataIntoCache,
  deleteCachedData,
  getCachedData,
} = require('../../core/redisUtils');

const logger = contextLogger.getContext('', {
  file: 'cacheUserMemoriesService.js',
});

module.exports = class CacheUserMemoriesService {
  constructor(memory) {
    this.memory = memory;
  }

  async checkUserExists(userID) {
    headersObj.userid = userID;
    const headers = headersObj;
    const getUserEndPoint = '/v1/users/userbyid/';
    const authorObject = await getCachedData(`${redisKeyForUser}-${userID}`);
    if (authorObject && authorObject.data.length) {
      return true;
    }
    const userObject = await callUserService({
      endPoint: `${getUserEndPoint}${userID}`,
      headers,
    });

    if (userObject && userObject.data.length) {
      return true;
    }
    return false;
  }

  async getMemoryAndCacheIt(memoryID, userID) {
    const key = memoryID;
    const encodedMemmoryID = encodeSequenceIDToHashID(memoryID);
    let memoryObj = {};
    const getMemoriesEndPoint = '/v1/memories/';
    try {
      headersObj.userid = userID;
      const headers = headersObj;
      memoryObj = await callMemoryService({
        endPoint: `${getMemoriesEndPoint}${encodedMemmoryID}`,
        headers,
        methodName: 'GET',
      });
      await deleteCachedData(`${redisKey}-${userID}-${key}`);
      await setDataIntoCache(`${redisKey}-${userID}-${key}`, {
        memoryList: memoryObj.data,
        memories: { page: memoryObj.page },
      });
      logger.info(`Cache created for key ${redisKey}-${userID}-${key}`);
    } catch (error) {
      this.logger.error(
        'Error occurred in getMemoryAndCacheIt during Memory Service call ::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  async getMemories(predicate) {
    try {
      const memoryList = await this.memory.findAll({
        ...predicate,
        attributes: ['id', 'status', 'whocansee', 'owner_id'],
      });
      return memoryList;
    } catch (error) {
      logger.error('Error occurred in the checkIsMemoryCreated ::');
      logger.error(error.stack);
      throw error;
    }
  }

  async buildCacheForAllMemories(memoryList) {
    try {
      for (let i = 0; i < memoryList.length; i += 1) {
        const memory = memoryList[i];
        const { id, owner_id } = memory;
        await this.getMemoryAndCacheIt(id, owner_id);
      }
      logger.info(`Cache created for  ${memoryList.length} memories`);
    } catch (error) {
      logger.error(' Error occurred in the buildCacheForAllMemories ::');
      logger.error(error.stack);
      throw error;
    }
  }

  async execute(cognitoIDs) {
    try {
      const predicate = {
        where: {
          status: MemoryStatus.Publish,
          is_deleted: false,
        },
      };
      if (cognitoIDs && cognitoIDs.length) {
        predicate.where = {
          owner_id: cognitoIDs,
          status: MemoryStatus.Publish,
          is_deleted: false,
        };
      }
      const memoryList = await this.getMemories(predicate);
      if (memoryList && memoryList.length) {
        logger.info(`Found ${memoryList.length} memories`);
        await this.buildCacheForAllMemories(memoryList);
      }
    } catch (error) {
      logger.error(' Error occurred in the cacheUserMemoriesService ::');
      logger.error(error.stack);
      throw error;
    }
  }

  static create() {
    const service = new CacheUserMemoriesService(Memory);
    return service;
  }
};
