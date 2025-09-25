const BaseUseCase = require('../../BaseUseCase');
const { Collection, MemoryIntoCollection, Memory } = require('../../../models');
const Role = require('../../../common/enumerations/Role');
const {
  mapData,
  mapResponseData,
  handleBookOrder,
} = require('../../../core/collectionUtils');
const db = require('../../../models');
const {
  createCollectionMemoryObject,
  mapHashValuesToMemoryIds,
} = require('../../../core/memoryUtils');
const {
  createIndex,
  mapCollectionData,
} = require('../../../core/typesenseUtils');
const { deleteCachedData } = require('../../../core/redisUtils');
const TypesenseCollection = require('../../../common/enumerations/TypesenseCollection');
const { envData } = require('../../../config/config');

const { CACHE_PREFIX, ENABLE_GLOBAL_SEARCH = 0 } = envData;
const redisKey = `${CACHE_PREFIX}-Memories`;

module.exports = class AddCollectionUseCase extends BaseUseCase {
  constructor(request, response, collection, memoryIntoCollection, memory) {
    super(request, response);
    this.collection = collection;
    this.memoryIntoCollection = memoryIntoCollection;
    this.memory = memory;
    this.logger = this.logger.getContext('', {
      file: 'AddCollectionUseCase.js',
    });
  }

  async execute() {
    let decodedMemoryID;
    const { body, headers } = this.request;
    const mappedData = mapData(body);
    const { memoryID } = body;
    const loggedInUser = this.request.user;
    if (memoryID && memoryID.length) {
      decodedMemoryID = mapHashValuesToMemoryIds(memoryID);
    }

    await this.authorize(
      [Role.Alumni, Role.Superadmin, Role.Supervisor],
      loggedInUser,
      headers
    );
    const userID = loggedInUser.sub;
    mappedData.user_id = userID;

    try {
      if (mappedData.parent_id) {
        const collectionDetails = await this.findCollectionByParentId(
          +mappedData.parent_id
        );
        if (!collectionDetails)
          return { data: {}, msgCode: 'PARENT_ID_NOT_FOUND' };
      }

      if (decodedMemoryID && decodedMemoryID.length) {
        const memoryList = await this.findMemoriesByUserID(
          decodedMemoryID,
          userID
        );

        if (decodedMemoryID.length !== memoryList.length)
          return { data: {}, msgCode: 'ONE_OF_MEMORY_NOT_FOUND' };
      }

      const result = await db.sequelize.transaction(async (t) => {
        const collectionData = await this.createCollection(mappedData, t);
        this.logger.info(`Add Collection :: ${JSON.stringify(collectionData)}`);
        const collection = mapResponseData(collectionData);
        if (decodedMemoryID && decodedMemoryID.length && collectionData.id) {
          await this.addMemoryToCollections(
            decodedMemoryID,
            collectionData.id,
            t
          );
        }
        return { data: collection, msgCode: 'COLLECTION_ADDED' };
      });
      if (decodedMemoryID && decodedMemoryID.length) {
        const deleteCache = [];
        for (let i = 0; i < decodedMemoryID.length; i += 1) {
          const key = decodedMemoryID[i];
          deleteCache.push(deleteCachedData(`${redisKey}-${userID}-${key}`));
        }
        await Promise.all(deleteCache);
      }
      // Index collection in typesense for search
      if (+ENABLE_GLOBAL_SEARCH) {
        const documentData = await mapCollectionData([result.data]);
        await createIndex({
          collectionName: TypesenseCollection.Collection,
          document: documentData[0],
        });
      }

      // after the collection is created, check if the created colllection has isBook and isBookOrdered as true.
      // if yes, then we need to send a mail to the user and the admin
      if (result.data.isBook && result.data.isBookOrdered) {
        await handleBookOrder(result.data, loggedInUser);
      }

      return { data: result.data, msgCode: result.msgCode };
    } catch (error) {
      this.logger.error('Error occurred in AddCollectionUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async findCollectionByParentId(parentId) {
    try {
      const collectionDetails = await this.collection.findByPk(parentId);
      return collectionDetails;
    } catch (error) {
      this.logger.error(
        'Error occurred while fetching collection details by primary key ::'
      );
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

  async createCollection(mappedData, t) {
    try {
      const mapDataResult = await this.collection.create(mappedData, {
        transaction: t,
      });
      return mapDataResult;
    } catch (error) {
      this.logger.error('Error occurred in createCollection ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async addMemoryToCollections(memoryID, collectionID, t) {
    const mappedData = createCollectionMemoryObject(memoryID, collectionID);
    try {
      await this.memoryIntoCollection.bulkCreate(mappedData, {
        transaction: t,
      });
    } catch (error) {
      this.logger.error('Error occurred in addMemoryToCollections ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new AddCollectionUseCase(
      request,
      response,
      Collection,
      MemoryIntoCollection,
      Memory
    );
    return useCase;
  }
};
