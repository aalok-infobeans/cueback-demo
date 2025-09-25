const HttpError = require('standard-http-error');
const { decodeHashIDToSequenceID } = require('../../../core/hashidUtils');
const BaseUseCase = require('../../BaseUseCase');
const {
  Memory,
  MemoryShare,
  MemoryWhoElseWasThere,
  MemoryCollaborator,
  MemoryIntoCollection,
  MemoryTag,
  Collection,
} = require('../../../models');
const Role = require('../../../common/enumerations/Role');
const db = require('../../../models');
// const { callMediaService } = require('../../../core/serviceCallUtils');
const MemoryStatusType = require('../../../common/enumerations/MemoryStatusType');
const WhoCanSeeMemory = require('../../../common/enumerations/WhoCanSeeMemory');
const SystemCollectionType = require('../../../common/enumerations/SystemCollections');
const { callMemoryService } = require('../../../core/serviceCallUtils');
const { createIndex, mapMemoryData } = require('../../../core/typesenseUtils');
const TypesenseCollection = require('../../../common/enumerations/TypesenseCollection');
const { envData } = require('../../../config/config');
const AppType = require('../../../common/enumerations/AppType');
const Platform = require('../../../common/enumerations/PlatformType');

const {
  ENABLE_GLOBAL_SEARCH = 0,
  INTERNAL_CALL_USERNAME,
  INTERNAL_CALL_PASSWORD,
} = envData;
module.exports = class RecoverMemoryUseCase extends BaseUseCase {
  constructor(
    request,
    response,
    memory,
    memoryShare,
    memoryWhoElseWasThere,
    memoryCollaborator,
    memoryIntoCollection,
    memoryTag,
    collection
  ) {
    super(request, response);
    this.memory = memory;
    this.memoryShare = memoryShare;
    this.memoryWhoElseWasThere = memoryWhoElseWasThere;
    this.memoryCollaborator = memoryCollaborator;
    this.memoryIntoCollection = memoryIntoCollection;
    this.memoryTag = memoryTag;
    this.collection = collection;
    this.logger = this.logger.getContext('', {
      file: 'RecoverMemoryUseCase.js',
    });
  }

  validate(decodeMemoryID, decodeCollectionID) {
    const { memoryID, collectionID } = this.request.params;
    if (!memoryID) {
      throw new HttpError(400, this.request.t('MEMORY_ID_EMPTY'));
    }
    if (!decodeMemoryID.length) {
      throw new HttpError(400, this.request.t('INVALID_MEMORY_ID'));
    }
    if (!collectionID) {
      throw new HttpError(400, this.request.t('COLLECTION_ID_EMPTY'));
    }
    if (!decodeCollectionID.length) {
      throw new HttpError(400, this.request.t('INVALID_COLLECTION_ID'));
    }
  }

  async findMemory(t, memoryID, authorID) {
    try {
      const isMemory = await this.memory.findOne({
        where: { id: +memoryID, owner_id: authorID },
        transaction: t,
      });

      if (isMemory && isMemory.status !== MemoryStatusType.Deleted) {
        throw new HttpError(
          400,
          this.request.t('MEMORY_NOT_IN_DELETED_STATUS')
        );
      }
      return isMemory;
    } catch (error) {
      this.logger.error(
        'Error occurred in findMemory of RecoverMemoryUseCase::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  async updateMemoryToRecover(t, memoryID) {
    try {
      const isUpdateMemoryForDelete = await this.memory.update(
        {
          is_deleted: false,
          status: MemoryStatusType.Drafts,
          whocansee: WhoCanSeeMemory.Private,
        },
        {
          where: { id: +memoryID },
          transaction: t,
        }
      );
      return isUpdateMemoryForDelete;
    } catch (error) {
      this.logger.error(
        'Error occurred in updateMemoryToRecover of RecoverMemoryUseCase::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  async recoverMemoryForShare(t, memoryID) {
    try {
      const isDeleteMemoryForShare = await this.memoryShare.update(
        { is_deleted: false },
        {
          where: { memory_id: +memoryID },
          transaction: t,
        }
      );
      return isDeleteMemoryForShare;
    } catch (error) {
      this.logger.error(
        'Error occurred in deleteMemoryForShare of RecoverMemoryUseCase::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  async recoverMemoryWhoElseWasThere(t, memoryID) {
    try {
      const isDeleteMemoryWhoElseWasThere =
        await this.memoryWhoElseWasThere.update(
          { is_deleted: false },
          {
            where: { memory_id: +memoryID },
            transaction: t,
          }
        );
      return isDeleteMemoryWhoElseWasThere;
    } catch (error) {
      this.logger.error(
        'Error occurred in deleteMemoryWhoElseWasThere of RecoverMemoryUseCase::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  async recoverMemoryCollaborators(t, memoryID) {
    try {
      const isDeleteMemoryCollaborators = await this.memoryCollaborator.update(
        { is_deleted: false },
        {
          where: { memory_id: +memoryID },
          transaction: t,
        }
      );
      return isDeleteMemoryCollaborators;
    } catch (error) {
      this.logger.error(
        'Error occurred in deleteMemoryCollaborators of RecoverMemoryUseCase::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  async recoverMemoryToCollections(t, memoryID, decodedCollectionID) {
    try {
      const isDeleteMemoryToCollections =
        await this.memoryIntoCollection.update(
          { is_deleted: false },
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
      if (decodedCollectionID != recentlyDeletedCollectionID.id) {
        throw new HttpError(
          400,
          this.request.t('COLLECTION_ID_NOT_RECENTLY_DELETED')
        );
      }
      // Remove memory from recently deleted, Draft and Published Collections
      await this.memoryIntoCollection.destroy({
        where: {
          memory_id: +memoryID,
          collection_id: [
            recentlyDeletedCollectionID.id,
            SystemCollectionType.Drafts,
            SystemCollectionType.Published,
          ],
        },
        transaction: t,
      });
      // Add memory to Drafts Collections
      await this.memoryIntoCollection.create(
        {
          memory_id: +memoryID,
          collection_id: SystemCollectionType.Drafts,
        },
        {
          transaction: t,
        }
      );
      return isDeleteMemoryToCollections;
    } catch (error) {
      this.logger.error(
        'Error occurred in deleteMemoryToCollections of RecoverMemoryUseCase::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  async recoverMemoryTags(t, memoryID) {
    try {
      const isDeleteMemoryTags = await this.memoryTag.update(
        { is_deleted: false },
        {
          where: { memory_id: +memoryID },
          transaction: t,
        }
      );
      return isDeleteMemoryTags;
    } catch (error) {
      this.logger.error(
        'Error occurred in deleteMemoryTags of RecoverMemoryUseCase::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  // async callRecoverMediaService(t, memoryID, headers) {
  //   const getMediaEndPoint = '/v1/media/soft/content/';
  //   try {
  //     const response = await callMediaService({
  //       endPoint: `${getMediaEndPoint}${memoryID}`,
  //       headers,
  //       methodName: 'DELETE',
  //     });
  //     return response.code === 200;
  //   } catch (error) {
  //     this.logger.error('Error occurred in callMediaService ::');
  //     this.logger.error(error.stack);
  //     throw error;
  //   }
  // }

  async execute() {
    let msgCode;
    const loggedInUser = this.request.user;
    const { memoryID, collectionID } = this.request.params;
    let { headers } = this.request;

    const decodeMemoryID = decodeHashIDToSequenceID(memoryID); // Its output always in array format
    const [decodedMemoryID] = decodeMemoryID;
    const decodeCollectionID = decodeHashIDToSequenceID(collectionID);
    const [decodedCollectionID] = decodeCollectionID;

    this.validate(decodeMemoryID, decodeCollectionID);
    await this.authorize(
      [Role.Alumni, Role.Superadmin, Role.Supervisor],
      loggedInUser,
      headers
    );

    const authorID = loggedInUser.sub;
    try {
      const result = await db.sequelize.transaction(async (t) => {
        const isMemory = await this.findMemory(t, decodedMemoryID, authorID);

        if (isMemory) {
          const isMemoryUpdateForRecover = await this.updateMemoryToRecover(
            t,
            decodedMemoryID
          );
          await this.recoverMemoryForShare(t, decodedMemoryID);
          await this.recoverMemoryWhoElseWasThere(t, decodedMemoryID);
          await this.recoverMemoryCollaborators(t, decodedMemoryID);
          await this.recoverMemoryToCollections(
            t,
            decodedMemoryID,
            decodedCollectionID
          );
          // this.callRecoverMediaService(t, decodedMemoryID, headers);
          await this.recoverMemoryTags(t, decodedMemoryID);
          if (isMemoryUpdateForRecover) {
            msgCode = 'MEMORY_RECOVERED';
          } else {
            msgCode = 'MEMORY_NOT_RECOVERED';
          }
        } else {
          msgCode = 'RECORD_NOT_FOUND';
        }
        return { msgCode };
      });

      if (result.msgCode == 'MEMORY_RECOVERED' && +ENABLE_GLOBAL_SEARCH) {
        let memoryObj = {};
        headers = {
          username: INTERNAL_CALL_USERNAME,
          password: INTERNAL_CALL_PASSWORD,
          apptype: AppType.MicroService,
          platform: Platform.Other,
        };
        const getMemoriesEndPoint = '/v1/memories/';
        // Index memory in typesense for search
        memoryObj = await callMemoryService({
          endPoint: `${getMemoriesEndPoint}${memoryID}`,
          headers,
        });
        const documentData = mapMemoryData(memoryObj.data);
        await createIndex({
          collectionName: TypesenseCollection.Memory,
          document: documentData[0],
        });
      }
      return { data: {}, msgCode: result.msgCode };
    } catch (error) {
      this.logger.error('Error occurred in RecoverMemoryUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new RecoverMemoryUseCase(
      request,
      response,
      Memory,
      MemoryShare,
      MemoryWhoElseWasThere,
      MemoryCollaborator,
      MemoryIntoCollection,
      MemoryTag,
      Collection
    );
    return useCase;
  }
};
