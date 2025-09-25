/* eslint-disable camelcase */
const BaseUseCase = require('../../BaseUseCase');
const { Memory, Collection, MemoryIntoCollection } = require('../../../models');
const Role = require('../../../common/enumerations/Role');
const {
  createMemoryCollectionObject,
  mapmemoryIntoCollectionRes,
} = require('../../../core/collectionUtils');

const {
  mapHashValuesToCollectionId,
} = require('../../../core/collectionUtils');
const { decodeHashIDToSequenceID } = require('../../../core/hashidUtils');

module.exports = class AddMemoryToCollectionUseCase extends BaseUseCase {
  constructor(request, response, memory, collection, memoryIntoCollection) {
    super(request, response);
    this.memory = memory;
    this.collection = collection;
    this.memoryIntoCollection = memoryIntoCollection;
    this.logger = this.logger.getContext('', {
      file: 'AddMemoryToCollectionUseCase.js',
    });
  }

  async execute() {
    const { collectionID } = this.request.body;
    const { memoryID } = this.request.params;
    const { headers } = this.request;
    const decodeMemoryID = decodeHashIDToSequenceID(memoryID); // Its output always in array format
    const [decodedMemoryID] = decodeMemoryID;
    const decodedCollectionID = mapHashValuesToCollectionId(collectionID);
    const mappedData = createMemoryCollectionObject(
      decodedCollectionID,
      decodedMemoryID
    );
    const data = {};

    const loggedInUser = this.request.user;
    await this.authorize(
      [Role.Alumni, Role.Superadmin, Role.Supervisor],
      loggedInUser,
      headers
    );
    try {
      const isMemoryExists = await this.memory.findOne({
        where: { id: +decodedMemoryID },
      });
      if (!isMemoryExists) {
        return {
          data,
          msgCode: 'MEMORY_NOT_FOUND',
        };
      }
      const isCollectionExists = await this.collection.findAll({
        where: {
          id: decodedCollectionID,
        },
      });
      if (isCollectionExists.length !== decodedCollectionID.length) {
        return {
          data,
          msgCode: 'COLLECTION_NOT_FOUND',
        };
      }
      const isExistsAny = await this.memoryIntoCollection.findOne({
        where: {
          memory_id: +decodedMemoryID,
          collection_id: decodedCollectionID,
        },
        raw: true,
      });

      if (isExistsAny) {
        return {
          data,
          msgCode: 'MEMORY_COLLECTION_RECORD_ALREADY_EXISTS',
        };
      }
      const memoryIntoCollection = await this.memoryIntoCollection.bulkCreate(
        mappedData
      );
      this.logger.info(
        `Add Memory To Collection :: ${JSON.stringify(memoryIntoCollection)}`
      );
      const mappedDataObject = mapmemoryIntoCollectionRes(memoryIntoCollection);
      return {
        data: mappedDataObject,
        msgCode: 'MEMORY_ADDED_INTO_COLLECTION',
      };
    } catch (error) {
      this.logger.error('Error occurred in AddMemoryToCollectionUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new AddMemoryToCollectionUseCase(
      request,
      response,
      Memory,
      Collection,
      MemoryIntoCollection
    );
    return useCase;
  }
};
