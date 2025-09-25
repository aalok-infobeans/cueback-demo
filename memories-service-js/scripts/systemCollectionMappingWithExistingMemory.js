/* eslint-disable no-await-in-loop */
const { Memory, MemoryIntoCollection } = require('../models');
const MemoryStatusType = require('../common/enumerations/MemoryStatusType');
const contextLogger = require('../core/logger');

const logger = contextLogger.getContext('', {
  file: 'systemCollectionMappingWithExistingMemory.js',
});

/*
 * The command to run this script is
 *  'node ./scripts/systemCollectionMappingWithExistingMemory.js'
 */
class SystemCollectionMappingWithExistingMemory {
  constructor(memory, memoryIntoCollection) {
    this.memory = memory;
    this.memoryIntoCollection = memoryIntoCollection;
  }

  // this fetches all the memories in the system.
  async getAllMemories() {
    try {
      const systemCollections = { allMemories: 1, draft: 2, published: 3 };
      const memories = await this.memory.findAll({
        attributes: ['id', 'status'],
      });
      return { systemCollections, memories };
    } catch (error) {
      logger.error('Error occurred in getAllMemories during DB call ::');
      logger.error(error.stack);
      throw error;
    }
  }

  async AddMemoryCollection(response) {
    const { systemCollections, memories } = response;
    let dataSet;
    for (let i = 0; i < memories.length; i += 1) {
      dataSet = [];
      const memory = memories[i];
      if (memory.status === MemoryStatusType.Publish) {
        dataSet = [
          {
            memory_id: memory.id,
            collection_id: systemCollections.allMemories,
          },
          {
            memory_id: memory.id,
            collection_id: systemCollections.published,
          },
        ];
      }
      if (memory.status === MemoryStatusType.Drafts) {
        dataSet = [
          {
            memory_id: memory.id,
            collection_id: systemCollections.allMemories,
          },
          {
            memory_id: memory.id,
            collection_id: systemCollections.draft,
          },
        ];
      }
      if (dataSet && dataSet.length) {
        await this.memoryIntoCollection.bulkCreate(dataSet);
      }

      logger.info(`Added Memory To Collections :: ${JSON.stringify(dataSet)}`);
    }
  }

  async execute() {
    try {
      const response = await this.getAllMemories();

      await this.AddMemoryCollection(response);
    } catch (error) {
      logger.error(' Error occurred in the execute ::');
      logger.error(error.stack);
      throw error;
    }
  }

  static create() {
    const service = new SystemCollectionMappingWithExistingMemory(
      Memory,
      MemoryIntoCollection
    );
    return service;
  }
}

const instance = SystemCollectionMappingWithExistingMemory.create();
instance.execute();
