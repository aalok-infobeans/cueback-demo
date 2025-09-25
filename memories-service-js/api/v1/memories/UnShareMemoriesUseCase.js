/* eslint-disable no-await-in-loop */
/* eslint-disable camelcase */
const HttpError = require('standard-http-error');
const { Op } = require('sequelize');
const BaseUseCase = require('../../BaseUseCase');
const { Memory, MemoryShare } = require('../../../models');
const Role = require('../../../common/enumerations/Role');
const AppType = require('../../../common/enumerations/AppType');
const Platform = require('../../../common/enumerations/PlatformType');
const { deleteCachedData } = require('../../../core/redisUtils');
const { envData } = require('../../../config/config');

const { CACHE_PREFIX, INTERNAL_CALL_USERNAME, INTERNAL_CALL_PASSWORD } =
  envData;
const redisKey = `${CACHE_PREFIX}-Memories`;
const redisKeyForAllRecentMemoryID = `${CACHE_PREFIX}-All-Recent-Memories`;
const redisKeyForAllTimelineMemoryID = `${CACHE_PREFIX}-All-Timeline-Memories`;
const redisKeyForRecentMemoryID = `${CACHE_PREFIX}-Recent-Memories`;
const redisKeyForTimelineMemoryID = `${CACHE_PREFIX}-Timeline-Memories`;
const redisKeyForMeAndSharedMemoryIDForRecent = `${CACHE_PREFIX}-Me-Shared-Recent-Memories`;
const redisKeyForMeAndSharedMemoryIDForTimeline = `${CACHE_PREFIX}-Me-Shared-Timeline-Memories`;
const redisKeyForOnlySharedMemoryIDForRecent = `${CACHE_PREFIX}-Only-Shared-Memories`;
const redisKeyForOnlySharedMemoryIDForTimeline = `${CACHE_PREFIX}-Only-Shared-Timeline-Memories`;

const headersObj = {
  username: INTERNAL_CALL_USERNAME,
  password: INTERNAL_CALL_PASSWORD,
  apptype: AppType.MicroService,
  platform: Platform.Other,
};
module.exports = class UnShareMemoriesUseCase extends BaseUseCase {
  constructor(request, response, memory, memoryShare) {
    super(request, response);
    this.memoryShare = memoryShare;
    this.memory = memory;
    this.logger = this.logger.getContext('', {
      file: 'UnShareMemoriesUseCase.js',
    });
  }

  async deleteCacheForSharedUsers(unFriendUserID, memoryIDs, userID) {
    try {
      for (let i = 0; i < memoryIDs.length; i += 1) {
        await deleteCachedData(`${redisKey}-${userID}-${memoryIDs[i]}`);
        await deleteCachedData(`${redisKey}-${unFriendUserID}-${memoryIDs[i]}`);
      }

      await Promise.all([
        deleteCachedData(`${redisKeyForAllRecentMemoryID}-${unFriendUserID}`),
        deleteCachedData(`${redisKeyForAllTimelineMemoryID}-${unFriendUserID}`),
        deleteCachedData(`${redisKeyForRecentMemoryID}-${unFriendUserID}`),
        deleteCachedData(`${redisKeyForTimelineMemoryID}-${unFriendUserID}`),
        deleteCachedData(
          `${redisKeyForMeAndSharedMemoryIDForRecent}-${unFriendUserID}`
        ),
        deleteCachedData(
          `${redisKeyForMeAndSharedMemoryIDForTimeline}-${unFriendUserID}`
        ),
        deleteCachedData(
          `${redisKeyForOnlySharedMemoryIDForRecent}-${unFriendUserID}`
        ),
        deleteCachedData(
          `${redisKeyForOnlySharedMemoryIDForTimeline}-${unFriendUserID}`
        ),
        deleteCachedData(`${redisKeyForAllRecentMemoryID}-${userID}`),
        deleteCachedData(`${redisKeyForAllTimelineMemoryID}-${userID}`),
        deleteCachedData(`${redisKeyForRecentMemoryID}-${userID}`),
        deleteCachedData(`${redisKeyForTimelineMemoryID}-${userID}`),
        deleteCachedData(
          `${redisKeyForMeAndSharedMemoryIDForRecent}-${userID}`
        ),
        deleteCachedData(
          `${redisKeyForMeAndSharedMemoryIDForTimeline}-${userID}`
        ),
        deleteCachedData(`${redisKeyForOnlySharedMemoryIDForRecent}-${userID}`),
        deleteCachedData(
          `${redisKeyForOnlySharedMemoryIDForTimeline}-${userID}`
        ),
      ]);
    } catch (error) {
      this.logger.error('Error occurred in deleteCacheForSharedUsers ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async removeMemoryShare(memoryIDs, unFriendUserID, userID) {
    try {
      const sharedMemoryID = await this.memoryShare.findAll({
        where: {
          memory_id: memoryIDs,
          user_id: { [Op.or]: [userID, unFriendUserID] },
        },
        attributes: ['memory_id'],
        raw: true,
      });
      const memoryIDList = sharedMemoryID.map((items) => items.memory_id);
      await this.memoryShare.destroy({
        where: {
          memory_id: memoryIDList,
          user_id: { [Op.or]: [userID, unFriendUserID] },
        },
      });
      await this.deleteCacheForSharedUsers(
        unFriendUserID,
        memoryIDList,
        userID
      );
    } catch (error) {
      this.logger.error('Error occurred in removeMemoryShare ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  validate(userID, authorID) {
    if (userID !== authorID) {
      throw new HttpError(400, this.request.t('INVALID_AUTHOR'));
    }
  }

  async execute() {
    const { body, headers } = this.request;
    const { unFriendUserID } = body;
    const { userID } = this.request.params;

    let authorID;
    if (headers.apptype != AppType.MicroService) {
      const loggedInUser = this.request.user;
      authorID = loggedInUser.sub;
      await this.authorize(
        [Role.Alumni, Role.Superadmin, Role.Supervisor],
        loggedInUser,
        headers
      );
    } else {
      // For the internal service call, userid should pass in the request headers
      authorID = headers.userid;
    }

    this.validate(userID, authorID);

    try {
      // Get all the memoryID
      const memoryIDs = await this.memory.findAll({
        where: {
          owner_id: [userID, unFriendUserID],
          is_deleted: false,
        },
        attributes: ['id'],
        raw: true,
      });
      const memoryIDList = memoryIDs.map((items) => items.id);
      // Remove records from the memory share
      await this.removeMemoryShare(memoryIDList, unFriendUserID, userID);
      return { data: {}, msgCode: '' };
    } catch (error) {
      this.logger.error('Error occurred in UnShareMemoriesUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new UnShareMemoriesUseCase(
      request,
      response,
      Memory,
      MemoryShare
    );
    return useCase;
  }
};
