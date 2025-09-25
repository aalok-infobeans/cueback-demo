const BaseUseCase = require('../../BaseUseCase');
const { PromptMemory } = require('../../../models');
const AppType = require('../../../common/enumerations/AppType');
const { decodeHashIDToSequenceIDNumber } = require('../../../core/hashidUtils');

module.exports = class AddPromptMemoryMappingsUseCase extends BaseUseCase {
  constructor(request, response, promptMemory) {
    super(request, response);
    this.promptMemory = promptMemory;
    this.logger = this.logger.getContext('', {
      file: 'AddPromptMemoryUseCase.js',
    });
  }

  async addPromptMemoryInDB(promptMemoryMappingsForDb) {
    try {
      const promptMemoryObject = await this.promptMemory.bulkCreate(
        promptMemoryMappingsForDb
      );

      this.logger.info(
        `Added prompt memory user mappings :: ${JSON.stringify(
          promptMemoryObject
        )}`
      );
      return promptMemoryObject;
    } catch (error) {
      this.logger.error('Error occurred in addPromptMemoryInDB::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    const { headers } = this.request;

    if (headers.apptype != AppType.MicroService) {
      throw new Error(401, this.request.t('UNAUTHORIZED'));
    }

    try {
      const { body } = this.request;
      const { promptMemoryMappings } = body;

      const promptMemoryMappingsForDb = promptMemoryMappings.map((mapping) => {
        return {
          user_id: mapping.userID,
          prompt_id: decodeHashIDToSequenceIDNumber(mapping.promptID),
          memory_id: decodeHashIDToSequenceIDNumber(mapping.memoryID),
        };
      });
      let insertedMappings = await this.addPromptMemoryInDB(
        promptMemoryMappingsForDb
      );

      insertedMappings = insertedMappings.map((obj) => {
        return {
          userID: obj.user_id,
          promptID: obj.prompt_id,
          memoryID: obj.memory_id,
        };
      });
      return {
        data: { insertedMappings, count: insertedMappings.length },
        msgCode: 'DATA_SUCCESS',
      };
    } catch (error) {
      this.logger.error('Error occurred in AddPromptMemoryUseCase::');
      this.logger.error(error.message);
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new AddPromptMemoryMappingsUseCase(
      request,
      response,
      PromptMemory
    );
    return useCase;
  }
};
