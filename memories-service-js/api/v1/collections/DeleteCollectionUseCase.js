const HttpError = require('standard-http-error');
const { Op } = require('sequelize');
const BaseUseCase = require('../../BaseUseCase');
const {
  Collection,
  MemoryIntoCollection,
  CollectionShare,
  MemoryShare,
} = require('../../../models');
const Role = require('../../../common/enumerations/Role');
const db = require('../../../models');
const { decodeHashIDToSequenceID } = require('../../../core/hashidUtils');
const SystemCollections = require('../../../common/enumerations/SystemCollections');
const CollectionVisibility = require('../../../common/enumerations/CollectionVisibility');
const { deleteCachedData } = require('../../../core/redisUtils');
const { deleteIndex } = require('../../../core/typesenseUtils');
const TypesenseCollection = require('../../../common/enumerations/TypesenseCollection');
const {
  lastSoftDeletedCollectionID,
  mapMemories,
  mapSharedUserId,
  lastSharedCollectionDeleted,
} = require('../../../core/collectionUtils');
const { envData } = require('../../../config/config');

const { CACHE_PREFIX, ENABLE_GLOBAL_SEARCH = 0 } = envData;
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

module.exports = class DeleteCollectionUseCase extends BaseUseCase {
  constructor(
    request,
    response,
    collection,
    memoryIntoCollection,
    collectionShare,
    memoryShare
  ) {
    super(request, response);
    this.collection = collection;
    this.memoryIntoCollection = memoryIntoCollection;
    this.collectionShare = collectionShare;
    this.memoryShare = memoryShare;
    this.logger = this.logger.getContext('', {
      file: 'DeleteCollectionUseCase.js',
    });
  }

  validate(decodedCollectionID, recentlyDeletedCollectionID) {
    if (!+decodedCollectionID) {
      throw new HttpError(400, this.request.t('COLLECTION_ID_REQUIRED'));
    }
    if (SystemCollections.getList().includes(decodedCollectionID)) {
      throw new HttpError(
        400,
        this.request.t('SYSTEM_COLLECTION_CANNOT_DELETE')
      );
    }
    if (decodedCollectionID === recentlyDeletedCollectionID) {
      throw new HttpError(
        400,
        this.request.t('SYSTEM_COLLECTION_CANNOT_DELETE')
      );
    }
  }

  async isDefaultCollection(decodedCollectionID) {
    try {
      const collectionResult = await this.collection.findOne({
        where: {
          id: +decodedCollectionID,
          [Op.or]: [{ is_system: true }, { is_default: true }],
        },
      });
      if (collectionResult) {
        throw new HttpError(
          400,
          this.request.t('DEFAULT_COLLECTION_CANNOT_DELETE')
        );
      }
    } catch (error) {
      this.logger.error('Error occurred in isDefaultCollection::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async isRecentlyDeletedCollection() {
    try {
      const recentlyDeletedCollectionID = await this.collection.findOne({
        where: {
          name: SystemCollections.RecentlyDeletedStr,
          is_system: true,
          is_pinned: true,
          is_deleted: false,
        },
        atrributes: ['id'],
        raw: true,
      });
      return recentlyDeletedCollectionID;
    } catch (error) {
      this.logger.error('Error occurred in isRecentlyDeletedCollection::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  // eslint-disable-next-line consistent-return
  async getSoftDeletedCollection(t, userID) {
    try {
      const isCollection = await this.collection.findAll({
        where: { user_id: userID, is_deleted: true },
        transaction: t,
        raw: true,
      });
      return isCollection;
    } catch (error) {
      this.logger.error(
        'Error occurred in getSoftDeletedCollection of DeleteCollectionUseCase::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  async hardDeleteMemoryIntoCollection(t, collectionID) {
    try {
      const isUpdateMemoryIntoCollection =
        await this.memoryIntoCollection.destroy({
          where: { collection_id: { [Op.in]: collectionID } },
          transaction: t,
        });
      return isUpdateMemoryIntoCollection;
    } catch (error) {
      this.logger.error(
        'Error occurred in hardDeleteMemoryIntoCollection of DeleteCollectionUseCase::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  async hardDeleteCollection(t, collectionID, userID) {
    try {
      const isUpdateCollection = await this.collection.destroy({
        where: { id: { [Op.in]: collectionID }, user_id: userID },
        transaction: t,
      });
      return isUpdateCollection;
    } catch (error) {
      this.logger.error(
        'Error occurred in hardDeleteCollection of DeleteCollectionUseCase::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  async findCollection(t, collectionID, userID) {
    try {
      const isCollection = await this.collection.findOne({
        where: { id: +collectionID, user_id: userID },
        transaction: t,
        raw: true,
      });
      return isCollection;
    } catch (error) {
      this.logger.error(
        'Error occurred in findCollection of DeleteCollectionUseCase::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  async checkCollectionExist(collectionID, userID) {
    try {
      const isCollection = await this.collection.findOne({
        where: { id: +collectionID, user_id: userID },
        raw: true,
      });
      return isCollection;
    } catch (error) {
      this.logger.error(
        'Error occurred in checkCollectionExist of DeleteCollectionUseCase::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  async softDeleteMemoryIntoCollection(t, collectionID) {
    try {
      const isUpdateMemoryIntoCollection =
        await this.memoryIntoCollection.update(
          { is_deleted: true },
          {
            where: { collection_id: +collectionID },
            transaction: t,
          }
        );
      return isUpdateMemoryIntoCollection;
    } catch (error) {
      this.logger.error(
        'Error occurred in softDeleteMemoryIntoCollection of DeleteCollectionUseCase::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  async softDeleteCollection(t, collectionID, userID) {
    try {
      const isUpdateCollection = await this.collection.update(
        { is_deleted: true },
        {
          where: { id: +collectionID, user_id: userID },
          transaction: t,
        }
      );
      return isUpdateCollection;
    } catch (error) {
      this.logger.error(
        'Error occurred in softDeleteCollection of DeleteCollectionUseCase::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  async findMemoriesByCollectionId(collectionID) {
    try {
      const result = await this.memoryIntoCollection.findAll({
        where: { collection_id: collectionID },
        attributes: ['memory_id'],
        raw: true,
      });
      return result;
    } catch (error) {
      this.logger.error('Error occurred in findMemoriesByCollectionId ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async findUserByCollectionId(collectionID) {
    try {
      const result = await this.collectionShare.findAll({
        where: { collection_id: collectionID },
        attributes: ['user_id'],
        raw: true,
      });
      return result;
    } catch (error) {
      this.logger.error('Error occurred in findUserByCollectionId ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async hardDeleteSharedMemoryRecord(t, memoriesArr) {
    try {
      const result = await this.memoryShare.destroy({
        where: {
          memory_id: { [Op.in]: memoriesArr },
        },
        transaction: t,
      });
      return result;
    } catch (error) {
      this.logger.error('Error occurred in hardDeleteSharedMemoryRecord ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async hardDeleteSharedCollectionRecord(t, collectionID) {
    try {
      const result = await this.collectionShare.destroy({
        where: {
          collection_id: collectionID,
        },
        transaction: t,
      });
      return result;
    } catch (error) {
      this.logger.error(
        'Error occurred in hardDeleteSharedCollectionRecord ::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  async softDeleteSharedMemoryRecord(t, memoriesArr) {
    try {
      const result = await this.memoryShare.update(
        { is_deleted: true },
        {
          where: {
            memory_id: { [Op.in]: memoriesArr },
          },
          transaction: t,
        }
      );
      return result;
    } catch (error) {
      this.logger.error('Error occurred in softDeleteSharedMemoryRecord ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async softDeleteSharedCollectionRecord(t, collectionID) {
    try {
      const result = await this.collectionShare.update(
        { is_deleted: true },
        {
          where: {
            collection_id: collectionID,
          },
          transaction: t,
        }
      );
      return result;
    } catch (error) {
      this.logger.error(
        'Error occurred in softDeleteSharedCollectionRecord ::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  async findSharedCollectionDetails(collectionID) {
    try {
      const result = await this.collection.findAll({
        where: {
          id: collectionID,
          visibility: CollectionVisibility.Shared,
        },
        raw: true,
      });
      return result;
    } catch (error) {
      this.logger.error('Error occurred in findSharedCollectionDetails ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async deleteCacheRecord(usersIdArr) {
    try {
      for (let i = 0; i < usersIdArr.length; i += 1) {
        const userID = usersIdArr[i];
        // Delete existing cached memory ids
        // eslint-disable-next-line no-await-in-loop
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
      this.logger.error('Error occurred in deleteCacheRecord ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  updateMessageCode(
    isUpdateCollection,
    isUpdateMemoryIntoCollection,
    isCollection
  ) {
    let msgCode;
    if (!isCollection) {
      msgCode = 'RECORD_NOT_FOUND';
    } else if (
      (isCollection && isUpdateCollection) ||
      isUpdateMemoryIntoCollection
    ) {
      msgCode = 'COLLECTION_DELETED';
    } else {
      msgCode = 'RECORD_NOT_FOUND';
    }
    this.logger.info(
      `Delete collection data :: ${JSON.stringify(
        isUpdateCollection,
        isUpdateMemoryIntoCollection
      )}`
    );
    return msgCode;
  }

  async execute() {
    let msgCode;
    const loggedInUser = this.request.user;
    const { collectionID } = this.request.params;
    const { headers } = this.request;
    await this.authorize(
      [Role.Alumni, Role.Superadmin, Role.Supervisor],
      loggedInUser,
      headers
    );
    const userID = loggedInUser.sub;
    const decodeCollectionID = decodeHashIDToSequenceID(collectionID);
    const [decodedCollectionID] = decodeCollectionID;
    const recentlyDeletedCollectionID =
      await this.isRecentlyDeletedCollection();
    const { id } = recentlyDeletedCollectionID;
    this.validate(decodedCollectionID, id);
    await this.isDefaultCollection(decodedCollectionID);
    const isCollectionExist = await this.checkCollectionExist(
      +decodedCollectionID,
      userID
    );
    if (!isCollectionExist) {
      throw new HttpError(400, this.request.t('RECORD_NOT_FOUND'));
    }
    try {
      const memoryDetails = await this.findMemoriesByCollectionId(
        +decodedCollectionID
      );
      const userDetails = await this.findUserByCollectionId(
        +decodedCollectionID
      );

      const result = await db.sequelize.transaction(async (t) => {
        const collectionResult = await this.getSoftDeletedCollection(t, userID);
        const lastSoftDeletedCollection =
          lastSoftDeletedCollectionID(collectionResult);
        const lastDeletedSharedCollection =
          lastSharedCollectionDeleted(collectionResult);
        await this.hardDeleteMemoryIntoCollection(t, lastSoftDeletedCollection);
        await this.hardDeleteCollection(t, lastSoftDeletedCollection, userID);

        // LOGIC: Hard Delete shared collection record
        if (
          memoryDetails &&
          userDetails &&
          lastDeletedSharedCollection &&
          lastDeletedSharedCollection.length
        ) {
          const memoriesArr = mapMemories(memoryDetails);
          await this.hardDeleteSharedMemoryRecord(t, memoriesArr);
          await this.hardDeleteSharedCollectionRecord(t, decodedCollectionID);
        }
        const isCollection = await this.findCollection(
          t,
          +decodedCollectionID,
          userID
        );

        const isUpdateMemoryIntoCollection =
          await this.softDeleteMemoryIntoCollection(t, +decodedCollectionID);
        const isUpdateCollection = await this.softDeleteCollection(
          t,
          +decodedCollectionID,
          userID
        );
        // LOGIC: Soft Delete shared collection record
        const isSharedCollection = await this.findSharedCollectionDetails(
          +decodedCollectionID
        );
        if (isSharedCollection && isSharedCollection.length) {
          const memoriesArr = mapMemories(memoryDetails);
          const usersIdArr = mapSharedUserId(userDetails);
          await this.softDeleteSharedMemoryRecord(t, memoriesArr);
          await this.softDeleteSharedCollectionRecord(t, decodeCollectionID);
          await this.deleteCacheRecord(usersIdArr);
        }

        msgCode = this.updateMessageCode(
          isUpdateMemoryIntoCollection,
          isUpdateCollection,
          isCollection
        );
        return { msgCode };
      });
      const deleteCache = [];
      for (let i = 0; i < memoryDetails.length; i += 1) {
        const key = memoryDetails[i].memory_id;
        deleteCache.push(deleteCachedData(`${redisKey}-${userID}-${key}`));
      }
      await Promise.all(deleteCache);
      if (result.msgCode == 'COLLECTION_DELETED' && +ENABLE_GLOBAL_SEARCH) {
        // Delete memory Index from typesense
        await deleteIndex({
          collectionName: TypesenseCollection.Collection,
          documentID: collectionID,
        });
      }
      return { data: {}, msgCode: result.msgCode };
    } catch (error) {
      this.logger.error('Error occurred in DeleteCollectionUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new DeleteCollectionUseCase(
      request,
      response,
      Collection,
      MemoryIntoCollection,
      CollectionShare,
      MemoryShare
    );
    return useCase;
  }
};
