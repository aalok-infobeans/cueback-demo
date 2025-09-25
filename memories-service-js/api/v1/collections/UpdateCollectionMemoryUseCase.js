const HttpError = require('standard-http-error');
const { Op } = require('sequelize');
const BaseUseCase = require('../../BaseUseCase');
const { Collection, MemoryIntoCollection, Memory } = require('../../../models');
const Role = require('../../../common/enumerations/Role');
const db = require('../../../models');
const {
  mapData,
  mapResponseData,
  handleBookOrder,
} = require('../../../core/collectionUtils');
const {
  decodeHashIDToSequenceID,
  encodeSequenceIDToHashID,
} = require('../../../core/hashidUtils');
const {
  createCollectionMemoryObject,
  mapHashValuesToMemoryIds,
} = require('../../../core/memoryUtils');
const { deleteCachedData } = require('../../../core/redisUtils');
const {
  updateIndex,
  mapCollectionData,
} = require('../../../core/typesenseUtils');
const TypesenseCollection = require('../../../common/enumerations/TypesenseCollection');
const { envData } = require('../../../config/config');

const { CACHE_PREFIX, ENABLE_GLOBAL_SEARCH = 0 } = envData;
const redisKey = `${CACHE_PREFIX}-Memories`;

module.exports = class UpdateCollectionMemoryUseCase extends BaseUseCase {
  constructor(request, response, collection, memoryIntoCollection, memory) {
    super(request, response);
    this.collection = collection;
    this.memoryIntoCollection = memoryIntoCollection;
    this.memory = memory;
    this.logger = this.logger.getContext('', {
      file: 'UpdateCollectionMemoryUseCase.js',
    });
  }

  async updateCollection(decodedCollectionID, userID, mappedData, t) {
    try {
      const response = await this.collection.update(mappedData, {
        where: { id: +decodedCollectionID, user_id: userID },
        transaction: t,
      });
      return response;
    } catch (error) {
      this.logger.error('Error occurred in updateCollection ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async checkSystemDefaultCollection(decodedCollectionID, userID) {
    try {
      const collectionData = await this.collection.findOne({
        where: {
          id: +decodedCollectionID,
          [Op.or]: { is_system: true, is_default: true },
        },
        raw: true,
      });

      if (collectionData) {
        throw new HttpError(
          400,
          this.request.t('CANNOT_UPDATE_SYSTEM_COLLECTION')
        );
      }
      const userCollectionData = await this.collection.findOne({
        where: {
          id: +decodedCollectionID,
          user_id: userID,
        },
        raw: true,
      });

      if (!userCollectionData) {
        throw new HttpError(400, this.request.t('RECORD_NOT_FOUND'));
      }
    } catch (error) {
      this.logger.error('Error occurred in checkSystemDefaultCollection ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async addUpdateMemoryToCollections(memoryID, collectionID, t) {
    const mappedData = createCollectionMemoryObject(memoryID, collectionID);
    try {
      await this.memoryIntoCollection.destroy({
        where: {
          collection_id: +collectionID,
        },
        transaction: t,
      });
      if (memoryID && memoryID.length) {
        await this.memoryIntoCollection.bulkCreate(mappedData, {
          transaction: t,
        });
      }
    } catch (error) {
      this.logger.error('Error occurred in addUpdateMemoryToCollections ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async findMemoriesByUserID(decodedMemoryID, userID) {
    try {
      const memoryList = await this.memory.findAll({
        where: { owner_id: userID, id: decodedMemoryID },
        attributes: ['id'],
        raw: true,
      });
      return memoryList;
    } catch (error) {
      this.logger.error(
        'Error occurred while fetching findMemoriesByUserID ::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    let decodedMemoryID = [];
    const { body, headers } = this.request;
    const { memoryID } = body;
    const mappedData = mapData(body);
    const { collectionID } = this.request.params;
    const loggedInUser = this.request.user;
    const userID = loggedInUser.sub;
    if (memoryID && memoryID.length) {
      decodedMemoryID = mapHashValuesToMemoryIds(memoryID);
    }
    let collectionData;

    await this.authorize(
      [Role.Alumni, Role.Superadmin, Role.Supervisor],
      loggedInUser,
      headers
    );
    const decodeCollectionID = decodeHashIDToSequenceID(collectionID);
    const [decodedCollectionID] = decodeCollectionID;
    await this.checkSystemDefaultCollection(decodedCollectionID, userID);
    if (decodedMemoryID && decodedMemoryID.length) {
      const memoryList = await this.findMemoriesByUserID(
        decodedMemoryID,
        userID
      );

      if (decodedMemoryID.length !== memoryList.length)
        return { data: {}, msgCode: 'ONE_OF_MEMORY_NOT_FOUND' };
    }
    try {
      const result = await db.sequelize.transaction(async (t) => {
        await this.updateCollection(decodedCollectionID, userID, mappedData, t);

        await this.addUpdateMemoryToCollections(
          decodedMemoryID,
          decodedCollectionID,
          t
        );

        return { msgCode: 'COLLECTION_UPDATED' };
      });

      const memoryIDs = decodedMemoryID.flat();
      for (let i = 0; i <= memoryIDs.length; i += 1) {
        const key = memoryIDs[i];
        /* eslint-disable no-await-in-loop */
        await deleteCachedData(`${redisKey}-${userID}-${key}`);
      }
      collectionData = await this.collection.findByPk(+decodedCollectionID);
      const mappedDataObject = mapResponseData(collectionData);
      // Update memory Index  in typesense for search
      if (+ENABLE_GLOBAL_SEARCH) {
        const documentData = await mapCollectionData([mappedDataObject]);
        await updateIndex({
          collectionName: TypesenseCollection.Collection,
          document: documentData[0],
          documentID: encodeSequenceIDToHashID(collectionID),
        });
      }

      if (mappedDataObject.isBook && mappedDataObject.isBookOrdered) {
        await handleBookOrder(mappedDataObject, loggedInUser);
      }

      return { data: mappedDataObject, msgCode: result.msgCode };
    } catch (error) {
      this.logger.error('Error occurred in UpdateCollectionMemoryUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new UpdateCollectionMemoryUseCase(
      request,
      response,
      Collection,
      MemoryIntoCollection,
      Memory
    );
    return useCase;
  }
};
