/* eslint-disable no-await-in-loop */
const HttpError = require('standard-http-error');
const { Op } = require('sequelize');
const {
  decodeHashIDToSequenceID,
  encodeSequenceIDToHashID,
} = require('../../../core/hashidUtils');
const BaseUseCase = require('../../BaseUseCase');
const {
  Memory,
  MemoryShare,
  MemoryWhoElseWasThere,
  MemoryCollaborator,
  MemoryIntoCollection,
  MemoryTag,
  Collection,
  MemoryBookMapper,
} = require('../../../models');
const Role = require('../../../common/enumerations/Role');
const db = require('../../../models');
const { callMediaService } = require('../../../core/serviceCallUtils');
const { deleteCachedData } = require('../../../core/redisUtils');
const { envData } = require('../../../config/config');
const MemoryStatusType = require('../../../common/enumerations/MemoryStatusType');
const SystemCollectionType = require('../../../common/enumerations/SystemCollections');
const {
  deleteIndex,
  updateIndex,
  mapCollectionData,
} = require('../../../core/typesenseUtils');
const TypesenseCollection = require('../../../common/enumerations/TypesenseCollection');
const AppType = require('../../../common/enumerations/AppType');
const Platform = require('../../../common/enumerations/PlatformType');
const {
  mapGetCollectionResponseData,
} = require('../../../core/collectionUtils');

const { callUserService } = require('../../../core/serviceCallUtils');

const {
  CACHE_PREFIX,
  ENABLE_GLOBAL_SEARCH = 0,
  INTERNAL_CALL_USERNAME,
  INTERNAL_CALL_PASSWORD,
} = envData;

const headersObj = {
  username: INTERNAL_CALL_USERNAME,
  password: INTERNAL_CALL_PASSWORD,
  apptype: AppType.MicroService,
  platform: Platform.Other,
};
const redisKey = `${CACHE_PREFIX}-Memories`;
const redisKeyForRecentMemoryID = `${CACHE_PREFIX}-Recent-Memories`;
const redisKeyForTimelineMemoryID = `${CACHE_PREFIX}-Timeline-Memories`;
const redisKeyForMeAndSharedMemoryIDForRecent = `${CACHE_PREFIX}-Me-Shared-Recent-Memories`;
const redisKeyForMeAndSharedMemoryIDForTimeline = `${CACHE_PREFIX}-Me-Shared-Timeline-Memories`;
const redisKeyForOnlySharedMemoryIDForRecent = `${CACHE_PREFIX}-Only-Shared-Memories`;
const redisKeyForOnlySharedMemoryIDForTimeline = `${CACHE_PREFIX}-Only-Shared-Timeline-Memories`;
const redisKeyForPublicMemoryIDForRecent = `${CACHE_PREFIX}-Public-Memories`;
const redisKeyForMePublicMemoryIDForRecent = `${CACHE_PREFIX}-Me-Public-Memories`;
const redisKeyForMeFriendsPublicMemoryIDForRecent = `${CACHE_PREFIX}-Me-Friends-Public-Memories`;
const redisKeyForPublicFriendsMemoryIDForRecent = `${CACHE_PREFIX}-Public-Friends-Memories`;
module.exports = class DeleteMemoryUseCase extends BaseUseCase {
  constructor(
    request,
    response,
    memory,
    memoryShare,
    memoryWhoElseWasThere,
    memoryCollaborator,
    memoryIntoCollection,
    memoryTag,
    collection,
    memoryBookMapper
  ) {
    super(request, response);
    this.memory = memory;
    this.memoryShare = memoryShare;
    this.memoryWhoElseWasThere = memoryWhoElseWasThere;
    this.memoryCollaborator = memoryCollaborator;
    this.memoryIntoCollection = memoryIntoCollection;
    this.memoryTag = memoryTag;
    this.collection = collection;
    this.memoryBookMapper = memoryBookMapper;
    this.logger = this.logger.getContext('', {
      file: 'DeleteMemoryUseCase.js',
    });
  }

  validate(decodeMemoryID) {
    const { memoryID } = this.request.params;
    if (!memoryID) {
      throw new HttpError(400, this.request.t('MEMORY_ID_EMPTY'));
    }
    if (!decodeMemoryID.length) {
      throw new HttpError(400, this.request.t('INVALID_MEMORY_ID'));
    }
  }

  async findMemory(t, memoryID, authorID) {
    try {
      const isMemory = await this.memory.findOne({
        where: { id: +memoryID, owner_id: authorID },
        transaction: t,
      });
      return isMemory;
    } catch (error) {
      this.logger.error(
        'Error occurred in findMemory of DeleteMemoryUseCase::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  async updateMemoryForDelete(t, memoryID) {
    try {
      const isUpdateMemoryForDelete = await this.memory.update(
        { is_deleted: true, status: MemoryStatusType.Deleted },
        {
          where: { id: +memoryID },
          transaction: t,
        }
      );
      return isUpdateMemoryForDelete;
    } catch (error) {
      this.logger.error(
        'Error occurred in updateMemoryForDelete of DeleteMemoryUseCase::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  async deleteMemoryForShare(t, memoryID) {
    try {
      const isDeleteMemoryForShare = await this.memoryShare.destroy({
        where: { memory_id: +memoryID },
        transaction: t,
      });
      return isDeleteMemoryForShare;
    } catch (error) {
      this.logger.error(
        'Error occurred in deleteMemoryForShare of DeleteMemoryUseCase::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  async deleteMemoryForBook(t, memoryID) {
    try {
      const isDeleteMemoryForBook = await this.memoryBookMapper.destroy({
        where: { memory_id: +memoryID },
        transaction: t,
      });
      return isDeleteMemoryForBook;
    } catch (error) {
      this.logger.error(
        'Error occurred in isDeleteMemoryForBook of DeleteMemoryUseCase::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  async deleteMemoryWhoElseWasThere(t, memoryID) {
    try {
      const isDeleteMemoryWhoElseWasThere =
        await this.memoryWhoElseWasThere.update(
          { is_deleted: true },
          {
            where: { memory_id: +memoryID },
            transaction: t,
          }
        );
      return isDeleteMemoryWhoElseWasThere;
    } catch (error) {
      this.logger.error(
        'Error occurred in deleteMemoryWhoElseWasThere of DeleteMemoryUseCase::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  async deleteMemoryCollaborators(t, memoryID) {
    try {
      const isDeleteMemoryCollaborators = await this.memoryCollaborator.update(
        { is_deleted: true },
        {
          where: { memory_id: +memoryID },
          transaction: t,
        }
      );
      return isDeleteMemoryCollaborators;
    } catch (error) {
      this.logger.error(
        'Error occurred in deleteMemoryCollaborators of DeleteMemoryUseCase::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  async deleteMemoryToCollections(t, memoryID) {
    try {
      const isDeleteMemoryToCollections =
        await this.memoryIntoCollection.update(
          { is_deleted: true },
          {
            where: { memory_id: +memoryID },
            transaction: t,
          }
        );
      // Need DB call to get sequential ID of recently deleted collection as it will different in other environment
      const recentlyDeletedCollectionID = await this.collection.findOne({
        where: {
          name: SystemCollectionType.RecentlyDeletedStr,
          is_system: true,
          is_pinned: true,
          is_deleted: false,
        },
        atrributes: ['id'],
        transaction: t,
        raw: true,
      });
      // Add deleted memory to recently deleted collection
      await this.memoryIntoCollection.create(
        { memory_id: +memoryID, collection_id: recentlyDeletedCollectionID.id },
        {
          transaction: t,
        }
      );
      return isDeleteMemoryToCollections;
    } catch (error) {
      this.logger.error(
        'Error occurred in deleteMemoryToCollections of DeleteMemoryUseCase::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  async deleteMemoryTags(t, memoryID) {
    try {
      const isDeleteMemoryTags = await this.memoryTag.update(
        { is_deleted: true },
        {
          where: { memory_id: +memoryID },
          transaction: t,
        }
      );
      return isDeleteMemoryTags;
    } catch (error) {
      this.logger.error(
        'Error occurred in deleteMemoryTags of DeleteMemoryUseCase::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  async callDeleteMediaService(t, memoryID) {
    const getMediaEndPoint = '/v1/media/soft/content/';
    try {
      const headers = {
        username: INTERNAL_CALL_USERNAME,
        password: INTERNAL_CALL_PASSWORD,
        apptype: AppType.MicroService,
        platform: Platform.Other,
      };
      const response = await callMediaService({
        endPoint: `${getMediaEndPoint}${memoryID}`,
        headers,
        methodName: 'DELETE',
      });
      return response.code === 200;
    } catch (error) {
      this.logger.error('Error occurred in callMediaService ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  getCollectionIDs(memorycollectionData) {
    const collectionID = memorycollectionData.map((item) => item.collection_id);
    return collectionID;
  }

  async deleteMemoryCache(friends) {
    try {
      for (let i = 0; i < friends.length; i += 1) {
        const { userID } = friends[i];
        await Promise.all([
          deleteCachedData(`${redisKeyForRecentMemoryID}-${userID}`),
          deleteCachedData(`${redisKeyForTimelineMemoryID}-${userID}`),
          deleteCachedData(
            `${redisKeyForMeAndSharedMemoryIDForRecent}-${userID}`
          ),
          deleteCachedData(
            `${redisKeyForMeAndSharedMemoryIDForTimeline}-${userID}`
          ),
          deleteCachedData(
            `${redisKeyForOnlySharedMemoryIDForRecent}-${userID}`
          ),
          deleteCachedData(
            `${redisKeyForOnlySharedMemoryIDForTimeline}-${userID}`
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
      }
    } catch (error) {
      this.logger.error('Error occurred in deleteMemoryCache ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async deleteMemoryCacheID(userID) {
    try {
      headersObj.userid = userID;
      const headers = headersObj;
      const friends = await callUserService({
        endPoint: '/v1/users/friends/list/',
        headers,
        methodName: 'GET',
      });
      if (friends && friends.data.length) {
        await this.deleteMemoryCache(friends.data);
      }
    } catch (error) {
      this.logger.error('Error occurred in deleteMemoryCacheID ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    let msgCode;
    const { memoryID } = this.request.params;
    const { headers } = this.request;

    const decodeMemoryID = decodeHashIDToSequenceID(memoryID); // Its output always in array format
    const [decodedMemoryID] = decodeMemoryID;
    this.validate(decodeMemoryID);
    let authorID;
    if (headers.apptype != AppType.MicroService) {
      const loggedInUser = this.request.user;
      await this.authorize(
        [Role.Alumni, Role.Superadmin, Role.Supervisor],
        loggedInUser,
        headers
      );
      authorID = loggedInUser.sub;
    } else {
      // For the internal service call, userid should pass in the request headers
      authorID = headers.userid;
    }

    try {
      const memorycollectionData = await this.memoryIntoCollection.findAll({
        where: {
          memory_id: decodedMemoryID,
          collection_id: {
            [Op.notIn]: [
              SystemCollectionType.AllMemories,
              SystemCollectionType.Published,
            ],
          },
        },
        raw: true,
      });

      const collectionID = this.getCollectionIDs(memorycollectionData);
      const result = await db.sequelize.transaction(async (t) => {
        const isMemory = await this.findMemory(t, decodedMemoryID, authorID);

        if (isMemory) {
          const isMemoryUpdateForDelete = await this.updateMemoryForDelete(
            t,
            decodedMemoryID
          );

          await this.deleteMemoryForShare(t, decodedMemoryID);

          await this.deleteMemoryWhoElseWasThere(t, decodedMemoryID);

          await this.deleteMemoryCollaborators(t, decodedMemoryID);

          await this.deleteMemoryToCollections(t, decodedMemoryID);

          // this.callDeleteMediaService(t, decodedMemoryID, headers);

          await this.deleteMemoryTags(t, decodedMemoryID);

          await this.deleteMemoryForBook(t, decodedMemoryID);

          if (isMemoryUpdateForDelete) {
            msgCode = 'MEMORY_DELETED';
            const key = decodedMemoryID;
            await Promise.all([
              deleteCachedData(`${redisKey}-${authorID}-${key}`),
              deleteCachedData(`${redisKeyForRecentMemoryID}-${authorID}`),
              deleteCachedData(`${redisKeyForTimelineMemoryID}-${authorID}`),
              deleteCachedData(
                `${redisKeyForMeAndSharedMemoryIDForRecent}-${authorID}`
              ),
              deleteCachedData(
                `${redisKeyForMeAndSharedMemoryIDForTimeline}-${authorID}`
              ),
              deleteCachedData(
                `${redisKeyForOnlySharedMemoryIDForRecent}-${authorID}`
              ),
              deleteCachedData(
                `${redisKeyForOnlySharedMemoryIDForTimeline}-${authorID}`
              ),
              deleteCachedData(
                `${redisKeyForPublicMemoryIDForRecent}-${authorID}`
              ),
              deleteCachedData(
                `${redisKeyForMePublicMemoryIDForRecent}-${authorID}`
              ),
              deleteCachedData(
                `${redisKeyForMeFriendsPublicMemoryIDForRecent}-${authorID}`
              ),
              deleteCachedData(
                `${redisKeyForPublicFriendsMemoryIDForRecent}-${authorID}`
              ),
            ]);
          } else {
            msgCode = 'MEMORY_NOT_DELETED';
          }
        } else {
          msgCode = 'RECORD_NOT_FOUND';
        }
        return { msgCode };
      });
      if (result.msgCode === 'MEMORY_DELETED') {
        // Delete memory Index and update collection index to typesense
        if (+ENABLE_GLOBAL_SEARCH) {
          await deleteIndex({
            collectionName: TypesenseCollection.Memory,
            documentID: memoryID,
          });

          const collectionData = await this.collection.findAll({
            where: { id: collectionID },
            raw: true,
          });

          const mappedDataObject = mapGetCollectionResponseData(collectionData);

          const collectionDocumentData = await mapCollectionData(
            mappedDataObject
          );

          for (let i = 0; i < collectionDocumentData.length; i += 1) {
            const collectionId = collectionDocumentData[i].collection_id;
            await updateIndex({
              collectionName: TypesenseCollection.Collection,
              document: collectionDocumentData[i],
              documentID: encodeSequenceIDToHashID(collectionId),
            });
          }
        }
        // Delete memoryID cache by async call
        this.deleteMemoryCacheID(authorID);
      }
      return { data: {}, msgCode: result.msgCode };
    } catch (error) {
      this.logger.error('Error occurred in DeleteMemoryUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new DeleteMemoryUseCase(
      request,
      response,
      Memory,
      MemoryShare,
      MemoryWhoElseWasThere,
      MemoryCollaborator,
      MemoryIntoCollection,
      MemoryTag,
      Collection,
      MemoryBookMapper
    );
    return useCase;
  }
};
