/* eslint-disable no-constant-condition */
/* eslint-disable no-await-in-loop */
const { Memory, Collection, MemoryIntoCollection } = require('../models');
const {
  mapMemoryResponseData,
  mapCollectionResponseData,
  getMemoryID,
} = require('../core/typesenseUtils');
const typesenseClient = require('../services/typesense/typesenseClient');
const MemoryStatusType = require('../common/enumerations/MemoryStatusType');
const AppType = require('../common/enumerations/AppType');
const Platform = require('../common/enumerations/PlatformType');
const TypesenseCollection = require('../common/enumerations/TypesenseCollection');
const { callUserService } = require('../core/serviceCallUtils');
const { getCachedData } = require('../core/redisUtils');
const contextLogger = require('../core/logger');
const { envData } = require('../config/config');

const { CACHE_PREFIX, INTERNAL_CALL_USERNAME, INTERNAL_CALL_PASSWORD } =
  envData;

const redisKeyForUser = `${CACHE_PREFIX}-Users`;
const headersObj = {
  username: INTERNAL_CALL_USERNAME,
  password: INTERNAL_CALL_PASSWORD,
  apptype: AppType.MicroService,
  platform: Platform.Other,
};

const logger = contextLogger.getContext('', {
  file: 'indexDBDataToTypesense.js',
});

/*
 * The command to run this script is. This is one time process to index existing data in typesense
 *  'node ./scripts/indexDBDataToTypesense.js'
 */
class IndexDBDataToTypesense {
  constructor(memory, collection, memoryIntoCollection) {
    this.memory = memory;
    this.collection = collection;
    this.memoryIntoCollection = memoryIntoCollection;
  }

  filterUserObjectData(usersData) {
    const filterData = usersData.map((item) => ({
      name: item.name,
      userID: item.userID,
      profilePicture: item.profilePicture,
    }));
    return filterData;
  }

  async getMemoryAuthorObject(authorID) {
    const getUserEndPoint = '/v1/users/userbyid/';
    headersObj.userid = authorID;
    const headers = headersObj;

    // get author user object from cache
    const authorObject = await getCachedData(`${redisKeyForUser}-${authorID}`);
    if (authorObject && authorObject.data.length) {
      const filterAuthorObj = this.filterUserObjectData(authorObject.data);
      return filterAuthorObj[0];
    }
    const userObject = await callUserService({
      endPoint: `${getUserEndPoint}${authorID}`,
      headers,
    });
    return userObject.data[0] || undefined;
  }

  // this fetches all the memories in the system in batches
  async getAllMemories(batchSize, offset) {
    try {
      const memories = await this.memory.findAll({
        where: {
          status: [MemoryStatusType.Publish, MemoryStatusType.Drafts],
        },
        limit: batchSize,
        offset,
      });
      for (let i = 0; i < memories.length; i += 1) {
        const authorObject = await this.getMemoryAuthorObject(
          memories[i].owner_id
        );
        memories[i].author_name = authorObject
          ? `${authorObject.name.first} ${authorObject.name.last}`
          : '';
      }

      const memoriesData = mapMemoryResponseData(memories);
      return memoriesData;
    } catch (error) {
      logger.error('Error occurred in getAllMemories during DB call ::');
      logger.error(error.stack);
      throw error;
    }
  }

  async getAllCollections(batchSize, offset) {
    try {
      const collections = await this.collection.findAll({
        where: { is_deleted: false, is_system: false, is_default: false },
        limit: batchSize,
        offset,
        raw: true,
      });

      if (collections && collections.length > 0) {
        for (let i = 0; i < collections.length; i += 1) {
          const memoryIntoCollection = await this.memoryIntoCollection.findAll({
            where: { is_deleted: false, collection_id: collections[i].id },
            raw: true,
            attributes: ['memory_id'],
            order: [['id', 'DESC']],
          });
          collections[i].memories = getMemoryID(memoryIntoCollection);
          collections[i].memory_count = memoryIntoCollection.length;
        }
      }
      const collectionsData = mapCollectionResponseData(collections);
      return collectionsData;
    } catch (error) {
      logger.error('Error occurred in getAllCollections during DB call ::');
      logger.error(error.stack);
      throw error;
    }
  }

  async indexMemoryDataToTypesense(memories) {
    await typesenseClient.client
      .collections(TypesenseCollection.Memory)
      .documents()
      .import(memories, { action: 'upsert' });

    logger.info(`Bulk added Memories to TypeSense`);
  }

  async indexCollectionDataToTypesense(collections) {
    await typesenseClient.client
      .collections(`${TypesenseCollection.Collection}`)
      .documents()
      .import(collections, { action: 'upsert' });

    logger.info(`Bulk added Collections to TypeSense`);
  }

  async execute() {
    try {
      // batching the memories instead of fetching all at once
      const batchSize = 100;
      let offset = 0;
      while (true) {
        logger.info(
          `Memory batch processing started for range ${offset + 1} to ${
            offset + batchSize
          } for processing`
        );
        const memories = await this.getAllMemories(batchSize, offset);
        if (!memories || memories.length === 0) {
          logger.info('No more memory batches to process. Exiting...');
          break;
        }
        await this.indexMemoryDataToTypesense(memories);
        logger.info('Memories in current batch indexed successfully');
        if (memories.length < batchSize) {
          logger.info('No more memory batches to process. Exiting...');
          break;
        }
        offset += batchSize;
        logger.info(
          `Memory batch processing finished. Next batch will start from ${
            offset + 1
          }`
        );
        logger.info(
          `------------------------------------------------------------------`
        );
      }
      logger.info('All memories indexed successfully');
      logger.info(
        `------------------------------------------------------------------`
      );
      logger.info(
        `------------------------------------------------------------------`
      );
      logger.info('Collections indexing started');

      offset = 0;
      while (true) {
        logger.info(
          `Collection batch processing started for range ${offset + 1} to ${
            offset + batchSize
          } for processing`
        );
        const collections = await this.getAllCollections(batchSize, offset);
        if (!collections || collections.length === 0) {
          logger.info('No more collection batches to process. Exiting...');
          break;
        }
        await this.indexCollectionDataToTypesense(collections);
        logger.info('Collections in current batch indexed successfully');
        if (collections.length < batchSize) {
          logger.info('No more collection batches to process. Exiting...');
          break;
        }
        offset += batchSize;
        logger.info(
          `Collection processing finished. Next batch will start from ${
            offset + 1
          }`
        );
        logger.info(
          `------------------------------------------------------------------`
        );
      }
    } catch (error) {
      logger.error(' Error occurred in the execute ::');
      logger.error(error.stack);
      throw error;
    }
  }

  static create() {
    const service = new IndexDBDataToTypesense(
      Memory,
      Collection,
      MemoryIntoCollection
    );
    return service;
  }
}

const instance = IndexDBDataToTypesense.create();
instance.execute();
