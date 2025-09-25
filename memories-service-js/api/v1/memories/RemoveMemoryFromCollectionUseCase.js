/* eslint-disable camelcase */
const BaseUseCase = require('../../BaseUseCase');
const { Memory, MemoryIntoCollection } = require('../../../models');
const Role = require('../../../common/enumerations/Role');

const {
  mapHashValuesToCollectionId,
} = require('../../../core/collectionUtils');
const { decodeHashIDToSequenceID } = require('../../../core/hashidUtils');

module.exports = class RemoveMemoryFromCollectionUseCase extends BaseUseCase {
  constructor(request, response, memory, memoryIntoCollection) {
    super(request, response);
    this.memory = memory;
    this.memoryIntoCollection = memoryIntoCollection;
    this.logger = this.logger.getContext('', {
      file: 'RemoveMemoryFromCollectionUseCase.js',
    });
  }

  async execute() {
    let msgCode;
    const { collectionID } = this.request.body;
    const { memoryID } = this.request.params;
    const { headers } = this.request;
    const decodeMemoryID = decodeHashIDToSequenceID(memoryID); // Its output always in array format
    const [decodedMemoryID] = decodeMemoryID;
    const decodedCollectionID = mapHashValuesToCollectionId(collectionID);

    const loggedInUser = this.request.user;
    await this.authorize(
      [Role.Alumni, Role.Superadmin, Role.Supervisor],
      loggedInUser,
      headers
    );
    try {
      const isDeleted = await this.memoryIntoCollection.destroy({
        where: {
          memory_id: +decodedMemoryID,
          collection_id: decodedCollectionID,
        },
      });
      if (isDeleted) {
        msgCode = 'MEMORY_REMOVED_FROM_COLLECTION';
      } else {
        msgCode = 'RECORD_NOT_FOUND';
      }

      this.logger.info(
        `Remove Memory from Collection :: ${JSON.stringify(isDeleted)}`
      );

      return {
        data: {},
        msgCode,
      };
    } catch (error) {
      this.logger.error(
        'Error occurred in RemoveMemoryFromCollectionUseCase ::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new RemoveMemoryFromCollectionUseCase(
      request,
      response,
      Memory,
      MemoryIntoCollection
    );
    return useCase;
  }
};
