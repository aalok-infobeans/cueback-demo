const HttpError = require('standard-http-error');
const { buildMemoryData } = require('../../../core/memoryResource');
const { mapResponseData } = require('../../../core/memoryUtils');
const contextLogger = require('../../../core/logger');
const {
  Memory,
  Collection,
  MemoryIntoCollection,
  MemoryShare,
  MemoryCollaborator,
  MemoryWhoElseWasThere,
  MemoryTag,
} = require('../../../models');
const { decodeHashIDToSequenceID } = require('../../../core/hashidUtils');

const logger = contextLogger.getContext('', {
  file: 'GetCelebrationOfLifeExpandedMemoryUseCase.js',
});

module.exports = class GetCelebrationOfLifeExpandedMemoryUseCase {
  constructor(request, response, memoryIntoCollection, collection, memory) {
    this.request = request;
    this.response = response;
    this.memoryIntoCollection = memoryIntoCollection;
    this.collection = collection;
    this.memory = memory;
  }

  async validate(decodedMemoryID, decodedCollectionID) {
    if (!+decodedCollectionID || typeof decodedCollectionID !== 'number') {
      throw new HttpError(400, this.request.t('COLLECTION_ID_REQUIRED'));
    }
    if (!+decodedMemoryID || typeof decodedMemoryID !== 'number') {
      throw new HttpError(400, 'Memory ID is required');
    }
  }

  async execute() {
    const { memoryID, collectionID } = this.request.params;
    const decodedMemoryIDArray = decodeHashIDToSequenceID(memoryID);
    const [decodedMemoryID] = decodedMemoryIDArray;
    const decodedCollectionIDArray = decodeHashIDToSequenceID(collectionID);
    const [decodedCollectionID] = decodedCollectionIDArray;

    try {
      this.validate(decodedMemoryID, decodedCollectionID);
      const collectionDbResult = await this.collection.findOne({
        where: {
          id: decodedCollectionID,
          is_deleted: false,
          is_system: false,
        },
        attributes: ['id', 'name', 'is_celebration_of_life', 'user_id'],
      });
      if (!collectionDbResult) {
        throw new HttpError(404, this.request.t('COLLECTION_NOT_FOUND'));
      }
      const collection = collectionDbResult.dataValues;
      if (!collection) {
        throw new HttpError(404, this.request.t('COLLECTION_NOT_FOUND'));
      }
      if (!collection.is_celebration_of_life) {
        throw new HttpError(404, this.request.t('COLLECTION_NOT_FOUND'));
      }
      const userID = collection.user_id;

      const memoryIntoCollectionDbResult =
        await this.memoryIntoCollection.findOne({
          where: {
            collection_id: decodedCollectionID,
            memory_id: decodedMemoryID,
          },
        });
      if (!memoryIntoCollectionDbResult) {
        throw new HttpError(
          404,
          `Requested memory is not a part of celebration of life collection`
        );
      }
      const predicate = {
        where: {
          id: decodedMemoryID,
          is_deleted: false,
        },
      };

      const include = [
        {
          model: MemoryShare,
          attributes: ['user_id'],
        },
        {
          model: MemoryWhoElseWasThere,
          attributes: ['user_id'],
        },
        {
          model: MemoryCollaborator,
          attributes: ['user_id'],
        },
        {
          model: MemoryIntoCollection,
          attributes: ['collection_id', 'memory_id'],
          include: Collection,
        },
        {
          model: MemoryTag,
          attributes: ['tag'],
        },
      ];

      const memoryDbResult = await this.memory.findOne({
        ...predicate,
        include,
        distinct: true,
        attributes: { exclude: [] },
        order: [[`created_at`, `DESC`]],
      });

      await buildMemoryData([memoryDbResult.dataValues], userID);
      const memoryList = mapResponseData([memoryDbResult.dataValues]);
      const [memory] = memoryList;
      this.response.send({
        data: memory,
        msgCode: this.request.t('DATA_SUCCESS'),
      });
    } catch (error) {
      logger.error(error.stack);
      const message = error.message || error.statusMessage;
      const code =
        error.code || error.statusCode ? error.code || error.statusCode : 400;
      const data = { code, message };
      this.response.status(code >= 100 && code < 600 ? code : 500).json(data);
    }
  }

  static create(request, response) {
    const useCase = new GetCelebrationOfLifeExpandedMemoryUseCase(
      request,
      response,
      MemoryIntoCollection,
      Collection,
      Memory
    );
    return useCase;
  }
};
