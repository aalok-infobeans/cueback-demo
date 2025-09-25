/* eslint-disable camelcase */
/* eslint-disable no-await-in-loop */
const moment = require('moment');
const { Op } = require('sequelize');
const { Memory, MemoryCollaborator } = require('../../models');
const contextLogger = require('../../core/logger');
const Platform = require('../../common/enumerations/PlatformType');
const Visibility = require('../../common/enumerations/WhoCanSeeMemory');
const MemoryStatus = require('../../common/enumerations/MemoryStatusType');
const AppType = require('../../common/enumerations/AppType');
const FilterType = require('../../common/enumerations/FilterType');
const { callUserService } = require('../../core/serviceCallUtils');
const { envData } = require('../../config/config');
const { getAllFriends } = require('../../core/memoryResource');

const {
  getAllRecentMemoryIDs,
  getMemoryIDsWithSharedMemoryIDs,
  getOnlySharedMemoryIDs,
  getPublicMemoryIDs,
  getMeAndPublicMemoryIDs,
  getMeFriendsAndPublicMemoryIDs,
  getPublicAndFriendsMemoryIDs,
} = require('../../query/rawQuery');

const {
  CACHE_PREFIX,
  ACTIVE_USER_TIME_DURATION,
  MEMORY_CREATION_TIME_DURATION,
} = envData;
const redisKeyForRecentMemoryID = `${CACHE_PREFIX}-Recent-Memories`;
const redisKeyForTimelineMemoryID = `${CACHE_PREFIX}-Timeline-Memories`;
const redisKeyForMeAndSharedMemoryIDForRecent = `${CACHE_PREFIX}-Me-Shared-Recent-Memories`;
const redisKeyForOnlySharedMemoryIDForRecent = `${CACHE_PREFIX}-Only-Shared-Memories`;
const redisKeyForPublicMemoryIDForRecent = `${CACHE_PREFIX}-Public-Memories`;
const redisKeyForMePublicMemoryIDForRecent = `${CACHE_PREFIX}-Me-Public-Memories`;
const redisKeyForMeFriendsPublicMemoryIDForRecent = `${CACHE_PREFIX}-Me-Friends-Public-Memories`;
const redisKeyForPublicFriendsMemoryIDForRecent = `${CACHE_PREFIX}-Public-Friends-Memories`;

const { setDataIntoCache, deleteCachedData } = require('../../core/redisUtils');
const { getMemoryIDs } = require('../../core/cronUtils');

const logger = contextLogger.getContext('', {
  file: 'cacheMemoryFeedService.js',
});

module.exports = class CacheMemoryFeedService {
  constructor(memory) {
    this.memory = memory;
  }

  async getAllActiveUsers() {
    const getUserEndPoint = `/v1/users/allusers/${ACTIVE_USER_TIME_DURATION}?activeuser=true`;
    try {
      const user = await callUserService({
        endPoint: getUserEndPoint,
        headers: { apptype: AppType.MicroService, platform: Platform.Other },
      });
      return user;
    } catch (error) {
      logger.error(
        'Error occurred in getAllActiveUsers during User Service call ::'
      );
      logger.error(error.stack);
      throw error;
    }
  }

  async getPrivateMemories(createdAt) {
    try {
      const memoryList = await this.memory.findAll({
        where: {
          [Op.or]: {
            created_at: {
              [Op.gt]: createdAt,
            },
            updated_at: {
              [Op.gt]: createdAt,
            },
          },
          status: MemoryStatus.Publish,
          is_cached: false,
          whocansee: { [Op.ne]: Visibility.Public },
        },
        attributes: ['id', 'status', 'whocansee', 'owner_id'],
      });
      return memoryList;
    } catch (error) {
      logger.error('Error occurred in the getPrivateMemories ::');
      logger.error(error.stack);
      throw error;
    }
  }

  async getPublicMemories() {
    const startOfDay = moment().startOf('day');
    const currentDateTime = new Date(startOfDay);
    try {
      const memoryList = await this.memory.findAll({
        where: {
          [Op.or]: {
            created_at: {
              [Op.gt]: currentDateTime,
            },
            updated_at: {
              [Op.gt]: currentDateTime,
            },
          },
          status: MemoryStatus.Publish,
          whocansee: Visibility.Public,
        },
        limit: 1,
        attributes: ['id', 'status', 'whocansee', 'owner_id'],
      });
      return memoryList;
    } catch (error) {
      logger.error('Error occurred in the getPublicMemories ::');
      logger.error(error.stack);
      throw error;
    }
  }

  async getRecentMemory(userID, orderBy) {
    try {
      const predicate = {
        where: {
          status: MemoryStatus.Publish,
          is_deleted: false,
          [Op.or]: [
            { '$Memory.owner_id$': userID },
            {
              [Op.and]: [
                { '$MemoryCollaborators.user_id$': userID },
                { '$MemoryCollaborators.join_status$': true },
              ],
            },
          ],
        },
        include: [
          {
            model: MemoryCollaborator,
            attributes: [],
            where: { join_status: true },
            required: false,
          },
        ],
        order: [[orderBy, 'DESC']],
      };
      const response = await this.memory.findAll({
        ...predicate,
        attributes: { include: ['id'] },
      });
      return response;
    } catch (error) {
      logger.error('Error occurred in the getRecentMemory ::');
      logger.error(error.stack);
      throw error;
    }
  }

  async getAllRecentMemory(userID, orderMemoryBy) {
    try {
      const argumentsObj = {
        userID,
        whoCanSee: Visibility.Public,
        status: MemoryStatus.Publish,
        isDeleted: false,
        orderMemoryBy,
      };
      const response = await getAllRecentMemoryIDs(argumentsObj);
      const memoryIds = response.map((item) => {
        return item.id;
      });
      return memoryIds;
    } catch (error) {
      logger.error('Error occurred in the getAllRecentMemory ::');
      logger.error(error.stack);
      throw error;
    }
  }

  async getSharedMemory(userID, orderMemoryBy, filterBy, friends) {
    try {
      let response;
      const argumentsObj = {
        userID,
        status: MemoryStatus.Publish,
        isDeleted: false,
        orderMemoryBy,
        friends,
      };
      switch (filterBy) {
        case FilterType.MeAndFriends:
          response = await getMemoryIDsWithSharedMemoryIDs(argumentsObj);
          break;
        case FilterType.Friends:
          response = await getOnlySharedMemoryIDs(argumentsObj);
          break;
        case FilterType.Public:
          response = await getPublicMemoryIDs(argumentsObj);
          break;
        case FilterType.MeAndPublic:
          response = await getMeAndPublicMemoryIDs(argumentsObj);
          break;
        case FilterType.MeFriendsAndPublic:
          response = await getMeFriendsAndPublicMemoryIDs(argumentsObj);
          break;
        case FilterType.PublicAndFriends:
          response = await getPublicAndFriendsMemoryIDs(argumentsObj);
          break;

        default:
          response = await getOnlySharedMemoryIDs(argumentsObj);
          break;
      }

      const memoryIds = response.map((item) => {
        return item.id;
      });
      return memoryIds;
    } catch (error) {
      logger.error('Error occurred in the getSharedMemory ::');
      logger.error(error.stack);
      throw error;
    }
  }

  async buildAllRecentMemoryCache(activeUsersList) {
    let orderBy;
    try {
      for (let i = 0; i < activeUsersList.length; i += 1) {
        const userID = activeUsersList[i];
        let friendList = [];
        let friends = `''`;
        // Get the user friends list to allow them to view unapproved public memory of freinds
        friendList = await getAllFriends(userID);
        if (friendList && friendList.length) {
          friends = friendList
            .map((friend) => {
              return `'${friend.userID}'`;
            })
            .join(',');
        }
        // Filter listing for recent and timeline view
        // Recent view : When apply filter by 'me' Get memory ids of self created memories to cache it.
        const memorySelfCreatedForRecent = await this.getRecentMemory(
          userID,
          (orderBy = 'updated_at')
        );
        const memoryIdsSelfCreatedForRecent = memorySelfCreatedForRecent.map(
          (item) => {
            return item.id;
          }
        );

        // Timeline view : When apply filter by 'me' Get memory ids of self created memories to cache it.
        const memorySelfCreatedForTimeline = await this.getRecentMemory(
          userID,
          (orderBy = 'date')
        );
        const memoryIdsSelfCreatedForTimeline =
          memorySelfCreatedForTimeline.map((item) => {
            return item.id;
          });

        // Filter listing for recent view
        // Recent view : When apply filter by 'meandfriends' Get memory ids of self created and shared memories to cache it.
        const memoryIdsSelfCreatedAndSharedMeForRecent =
          await this.getSharedMemory(
            userID,
            (orderBy = 'updated_at'),
            FilterType.MeAndFriends,
            friends
          );

        // Filter listing for recent  view
        // Recent view : When apply filter by 'friends' Get memory ids of only shared memories to cache it.
        const memoryIdsOnlySharedMeForRecent = await this.getSharedMemory(
          userID,
          (orderBy = 'updated_at'),
          FilterType.Friends,
          friends
        );

        // Filter listing for recent view
        // Recent view : When apply filter by 'public' Get memory ids of only shared memories to cache it.
        const publicMemoryIdsForRecentView = await this.getSharedMemory(
          userID,
          (orderBy = 'updated_at'),
          FilterType.Public,
          friends
        );

        // Filter listing for recent view
        // Recent view : When apply filter by 'meandpublic' Get memory ids of only shared memories to cache it.
        const meandpublicMemoryIdsForRecentView = await this.getSharedMemory(
          userID,
          (orderBy = 'updated_at'),
          FilterType.MeAndPublic,
          friends
        );

        // Filter listing for recent view
        // Recent view : When apply filter by 'mefriendsandpublic' Get memory ids of only shared memories to cache it.
        const mefriendsandpublicMemoryIdsForRecentView =
          await this.getSharedMemory(
            userID,
            (orderBy = 'updated_at'),
            FilterType.MeFriendsAndPublic,
            friends
          );

        // Filter listing for recent view
        // Recent view : When apply filter by 'publicandfriends' Get memory ids of only shared memories to cache it.
        const publicandfriendsMemoryIdsForRecentView =
          await this.getSharedMemory(
            userID,
            (orderBy = 'updated_at'),
            FilterType.PublicAndFriends,
            friends
          );

        // const uniqueMemoryIds = [...new Set(memoryIds)];
        // Delete existing cached memory ids
        await Promise.all([
          deleteCachedData(`${redisKeyForRecentMemoryID}-${userID}`),
          deleteCachedData(`${redisKeyForTimelineMemoryID}-${userID}`),
          deleteCachedData(
            `${redisKeyForMeAndSharedMemoryIDForRecent}-${userID}`
          ),
          deleteCachedData(
            `${redisKeyForOnlySharedMemoryIDForRecent}-${userID}`
          ),
          deleteCachedData(`${redisKeyForPublicMemoryIDForRecent}-${userID}`),
          deleteCachedData(`${redisKeyForMePublicMemoryIDForRecent}-${userID}`),
          deleteCachedData(
            `${redisKeyForMeFriendsPublicMemoryIDForRecent}-${userID}`
          ),
          deleteCachedData(
            `${redisKeyForPublicFriendsMemoryIDForRecent}-${userID}`
          ),
        ]);

        // Create cache for new memory ids
        await Promise.all([
          setDataIntoCache(`${redisKeyForRecentMemoryID}-${userID}`, {
            memoryIds: memoryIdsSelfCreatedForRecent,
          }),
          setDataIntoCache(`${redisKeyForTimelineMemoryID}-${userID}`, {
            memoryIds: memoryIdsSelfCreatedForTimeline,
          }),

          setDataIntoCache(
            `${redisKeyForMeAndSharedMemoryIDForRecent}-${userID}`,
            {
              memoryIds: memoryIdsSelfCreatedAndSharedMeForRecent,
            }
          ),
          setDataIntoCache(
            `${redisKeyForOnlySharedMemoryIDForRecent}-${userID}`,
            {
              memoryIds: memoryIdsOnlySharedMeForRecent,
            }
          ),
          setDataIntoCache(`${redisKeyForPublicMemoryIDForRecent}-${userID}`, {
            memoryIds: publicMemoryIdsForRecentView,
          }),
          setDataIntoCache(
            `${redisKeyForMePublicMemoryIDForRecent}-${userID}`,
            {
              memoryIds: meandpublicMemoryIdsForRecentView,
            }
          ),
          setDataIntoCache(
            `${redisKeyForMeFriendsPublicMemoryIDForRecent}-${userID}`,
            {
              memoryIds: mefriendsandpublicMemoryIdsForRecentView,
            }
          ),
          setDataIntoCache(
            `${redisKeyForPublicFriendsMemoryIDForRecent}-${userID}`,
            {
              memoryIds: publicandfriendsMemoryIdsForRecentView,
            }
          ),
        ]);
        logger.info(
          `STEP VII setDataIntoCache for key
           ${redisKeyForRecentMemoryID}-${userID} with ${memoryIdsSelfCreatedForRecent}
           and ${redisKeyForTimelineMemoryID}-${userID} with ${memoryIdsSelfCreatedForTimeline}
           and ${redisKeyForMeAndSharedMemoryIDForRecent}-${userID} with ${memoryIdsSelfCreatedAndSharedMeForRecent}
           and ${redisKeyForOnlySharedMemoryIDForRecent}-${userID} with ${memoryIdsOnlySharedMeForRecent}
           and ${redisKeyForPublicMemoryIDForRecent}-${userID} with ${publicMemoryIdsForRecentView}
           and ${redisKeyForMePublicMemoryIDForRecent}-${userID} with ${meandpublicMemoryIdsForRecentView}  
           and ${redisKeyForMeFriendsPublicMemoryIDForRecent}-${userID} with ${mefriendsandpublicMemoryIdsForRecentView}
           and ${redisKeyForPublicFriendsMemoryIDForRecent}-${userID} with ${publicandfriendsMemoryIdsForRecentView}          
           `
        );
      }
    } catch (error) {
      logger.error(' Error occurred in the buildAllRecentMemoryCache ::');
      logger.error(error.stack);
      throw error;
    }
  }

  async buildRecentMemoryCache(activeUsersList) {
    let orderBy;
    try {
      for (let i = 0; i < activeUsersList.length; i += 1) {
        const userID = activeUsersList[i];
        let friendList = [];
        let friends = `''`;
        // Get the user friends list to allow them to view unapproved public memory of freinds
        friendList = await getAllFriends(userID);
        if (friendList && friendList.length) {
          friends = friendList
            .map((friend) => {
              return `'${friend.userID}'`;
            })
            .join(',');
        }

        // Filter listing for recent and timeline view
        // Recent view : When apply filter by 'me' Get memory ids of self created memories to cache it.
        const memorySelfCreatedForRecent = await this.getRecentMemory(
          userID,
          (orderBy = 'updated_at')
        );
        const memoryIdsSelfCreatedForRecent = memorySelfCreatedForRecent.map(
          (item) => {
            return item.id;
          }
        );

        // Timeline view : When apply filter by 'me' Get memory ids of self created memories to cache it.
        const memorySelfCreatedForTimeline = await this.getRecentMemory(
          userID,
          (orderBy = 'date')
        );
        const memoryIdsSelfCreatedForTimeline =
          memorySelfCreatedForTimeline.map((item) => {
            return item.id;
          });

        // Filter listing for recent view
        // Recent view : When apply filter by 'meandfriends' Get memory ids of self created and shared memories to cache it.
        const memoryIdsSelfCreatedAndSharedMeForRecent =
          await this.getSharedMemory(
            userID,
            (orderBy = 'updated_at'),
            FilterType.MeAndFriends,
            friends
          );

        // Filter listing for recent view
        // Recent view : When apply filter by 'friends' Get memory ids of only shared memories to cache it.
        const memoryIdsOnlySharedMeForRecent = await this.getSharedMemory(
          userID,
          (orderBy = 'updated_at'),
          FilterType.Friends,
          friends
        );

        // Filter listing for recent view
        // Recent view : When apply filter by 'public' Get memory ids of only shared memories to cache it.
        const publicMemoryIdsForRecentView = await this.getSharedMemory(
          userID,
          (orderBy = 'updated_at'),
          FilterType.Public,
          friends
        );

        // Filter listing for recent view
        // Recent view : When apply filter by 'meandpublic' Get memory ids of only shared memories to cache it.
        const meandpublicMemoryIdsForRecentView = await this.getSharedMemory(
          userID,
          (orderBy = 'updated_at'),
          FilterType.MeAndPublic,
          friends
        );

        // Filter listing for recent view
        // Recent view : When apply filter by 'mefriendsandpublic' Get memory ids of only shared memories to cache it.
        const mefriendsandpublicMemoryIdsForRecentView =
          await this.getSharedMemory(
            userID,
            (orderBy = 'updated_at'),
            FilterType.MeFriendsAndPublic,
            friends
          );

        // Filter listing for recent view
        // Recent view : When apply filter by 'publicandfriends' Get memory ids of only shared memories to cache it.
        const publicandfriendsMemoryIdsForRecentView =
          await this.getSharedMemory(
            userID,
            (orderBy = 'updated_at'),
            FilterType.PublicAndFriends,
            friends
          );

        // const uniqueMemoryIds = [...new Set(memoryIds)];
        // Delete existing cached memory ids
        await Promise.all([
          deleteCachedData(`${redisKeyForRecentMemoryID}-${userID}`),
          deleteCachedData(`${redisKeyForTimelineMemoryID}-${userID}`),
          deleteCachedData(
            `${redisKeyForMeAndSharedMemoryIDForRecent}-${userID}`
          ),
          deleteCachedData(
            `${redisKeyForOnlySharedMemoryIDForRecent}-${userID}`
          ),
          deleteCachedData(`${redisKeyForPublicMemoryIDForRecent}-${userID}`),
          deleteCachedData(`${redisKeyForMePublicMemoryIDForRecent}-${userID}`),
          deleteCachedData(
            `${redisKeyForMeFriendsPublicMemoryIDForRecent}-${userID}`
          ),
          deleteCachedData(
            `${redisKeyForPublicFriendsMemoryIDForRecent}-${userID}`
          ),
        ]);

        // Create cache for new memory ids
        await Promise.all([
          setDataIntoCache(`${redisKeyForRecentMemoryID}-${userID}`, {
            memoryIds: memoryIdsSelfCreatedForRecent,
          }),
          setDataIntoCache(`${redisKeyForTimelineMemoryID}-${userID}`, {
            memoryIds: memoryIdsSelfCreatedForTimeline,
          }),

          setDataIntoCache(
            `${redisKeyForMeAndSharedMemoryIDForRecent}-${userID}`,
            {
              memoryIds: memoryIdsSelfCreatedAndSharedMeForRecent,
            }
          ),
          setDataIntoCache(
            `${redisKeyForOnlySharedMemoryIDForRecent}-${userID}`,
            {
              memoryIds: memoryIdsOnlySharedMeForRecent,
            }
          ),
          setDataIntoCache(`${redisKeyForPublicMemoryIDForRecent}-${userID}`, {
            memoryIds: publicMemoryIdsForRecentView,
          }),
          setDataIntoCache(
            `${redisKeyForMePublicMemoryIDForRecent}-${userID}`,
            {
              memoryIds: meandpublicMemoryIdsForRecentView,
            }
          ),
          setDataIntoCache(
            `${redisKeyForMeFriendsPublicMemoryIDForRecent}-${userID}`,
            {
              memoryIds: mefriendsandpublicMemoryIdsForRecentView,
            }
          ),
          setDataIntoCache(
            `${redisKeyForPublicFriendsMemoryIDForRecent}-${userID}`,
            {
              memoryIds: publicandfriendsMemoryIdsForRecentView,
            }
          ),
        ]);
        logger.info(
          `STEP VII setDataIntoCache for key
           ${redisKeyForRecentMemoryID}-${userID} with ${memoryIdsSelfCreatedForRecent}
           and ${redisKeyForTimelineMemoryID}-${userID} with ${memoryIdsSelfCreatedForTimeline}
           and ${redisKeyForMeAndSharedMemoryIDForRecent}-${userID} with ${memoryIdsSelfCreatedAndSharedMeForRecent}
           and ${redisKeyForOnlySharedMemoryIDForRecent}-${userID} with ${memoryIdsOnlySharedMeForRecent}
           and ${redisKeyForPublicMemoryIDForRecent}-${userID} with ${publicMemoryIdsForRecentView}
           and ${redisKeyForMePublicMemoryIDForRecent}-${userID} with ${meandpublicMemoryIdsForRecentView}
           and ${redisKeyForMeFriendsPublicMemoryIDForRecent}-${userID} with ${mefriendsandpublicMemoryIdsForRecentView}
           and ${redisKeyForPublicFriendsMemoryIDForRecent}-${userID} with ${publicandfriendsMemoryIdsForRecentView}
           `
        );
      }
    } catch (error) {
      logger.error(' Error occurred in the buildRecentMemoryCache ::');
      logger.error(error.stack);
      throw error;
    }
  }

  async checkIsPublicMemoryCreated(memoryList) {
    let isPublic = false;
    try {
      for (let i = 0; i < memoryList.length; i += 1) {
        const memory = memoryList[i];
        if (memory.whocansee === Visibility.Public) {
          isPublic = true;
          break;
        }
      }
      return isPublic;
    } catch (error) {
      logger.error(' Error occurred in the checkIsPublicMemoryCreated ::');
      logger.error(error.stack);
      throw error;
    }
  }

  async buildCacheForAllActiveUsers() {
    try {
      const activeUsersList = await this.getAllActiveUsers();
      logger.info(`getAllActiveUsers :${JSON.stringify(activeUsersList)}`);
      if (activeUsersList) {
        const activeUsersIds = activeUsersList.data.map((item) => {
          return item.cognito_uid;
        });
        logger.info(`activeUsersIds :${JSON.stringify(activeUsersIds)}`);
        await this.buildAllRecentMemoryCache(activeUsersIds);
      }
    } catch (error) {
      logger.error(' Error occurred in the buildCacheForAllActiveUsers ::');
      logger.error(error.stack);
      throw error;
    }
  }

  async buildCacheForPrivateMemory(memoryList) {
    const activeUsersIds = [];
    try {
      for (let i = 0; i < memoryList.length; i += 1) {
        const memory = memoryList[i];
        const { owner_id } = memory;
        if (memory.whocansee === Visibility.Private) {
          activeUsersIds.push(owner_id);
        }
      }
      const usersIDs = [...new Set(activeUsersIds)];
      logger.info(
        `Build cache for private memory UsersIds :${JSON.stringify(usersIDs)}`
      );
      // buildRecentMemoryCache builds cache of memory ids for both recent and timeline view.
      // For recent view it also creates cache's for all the filters, me, meandfriends, meandpublic and all the combinations
      // the name of the method is misleading as it only contains 'recent'.
      await this.buildRecentMemoryCache(usersIDs);
    } catch (error) {
      logger.error(' Error occurred in the buildCacheForPrivateMemory ::');
      logger.error(error.stack);
      throw error;
    }
  }

  async updateMemories(memoryList) {
    try {
      const ids = getMemoryIDs(memoryList);
      await this.memory.update(
        { is_cached: true },
        { silent: true, where: { id: ids } }
      );
      logger.info(` updated memories with is_cached true for ids ${ids}`);
    } catch (error) {
      logger.error('Error occurred in the checkIsMemoryCreated ::');
      logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    try {
      const createdAt = moment(Date.now())
        .subtract({ minutes: +MEMORY_CREATION_TIME_DURATION })
        .toISOString();
      // get all non-public memories which were created or updated within the last 5 mins
      const memoryList = await this.getPrivateMemories(createdAt);

      // check if any public memory was created or updated within the last 5 mins and get that.
      const publicMemory = await this.getPublicMemories();

      // if any private memories were created or updated
      if (memoryList && memoryList.length) {
        await this.buildCacheForPrivateMemory(memoryList);

        // update is_cached flag to true for the memory list
        await this.updateMemories(memoryList);
        // When public memory status changed from public to other visibility
        await this.buildCacheForAllActiveUsers();
      }
      if (publicMemory && publicMemory.length) {
        await this.buildCacheForAllActiveUsers();
      }
    } catch (error) {
      logger.error(' Error occurred in the CacheMemoryFeedService ::');
      logger.error(error.stack);
      throw error;
    }
  }

  static create() {
    const service = new CacheMemoryFeedService(Memory);
    return service;
  }
};
