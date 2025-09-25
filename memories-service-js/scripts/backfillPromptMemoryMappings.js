const { Op } = require('sequelize');
const { Memory } = require('../models');
const { callPromptService } = require('../core/serviceCallUtils');
const AppType = require('../common/enumerations/AppType');
const Platform = require('../common/enumerations/PlatformType');
const env = require('../config/config');
const contextLogger = require('../core/logger');
const { encodeSequenceIDToHashID } = require('../core/hashidUtils');

const { INTERNAL_CALL_USERNAME, INTERNAL_CALL_PASSWORD } = env.envData;

const logger = contextLogger.getContext('', {
  file: 'BackfillPromptMemoryMappings.js',
});

class BackfillPromptMemoryMappings {
  constructor(memory) {
    this.memory = memory;
  }

  async callPromptServiceToCreateMappings(promptMemoryMappings) {
    const promptMappingResponse = await callPromptService({
      endPoint: '/v1/prompts/memory/mapping',
      headers: {
        apptype: AppType.MicroService,
        platform: Platform.Other,
        username: INTERNAL_CALL_USERNAME,
        password: INTERNAL_CALL_PASSWORD,
      },
      methodName: 'Post',
      requestBody: { promptMemoryMappings },
    });
    return promptMappingResponse;
  }

  async getMemoriesWithPrompts() {
    // get all memories where prompt_id is not null
    const memories = await this.memory.findAll({
      where: {
        prompt_id: {
          [Op.not]: null,
        },
        id: {
          [Op.gt]: 18665,
        },
      },
      attributes: ['id', 'prompt_id', 'owner_id'],
    });

    return memories;
  }

  async execute() {
    try {
      const memoriesWithPrompts = await this.getMemoriesWithPrompts();
      logger.info(
        `Total memories with prompts :: ${memoriesWithPrompts.length}`
      );
      const promptMemoryMappings = memoriesWithPrompts.map((memory) => {
        return {
          promptID: encodeSequenceIDToHashID(memory.prompt_id),
          memoryID: encodeSequenceIDToHashID(memory.id),
          userID: memory.owner_id,
        };
      });

      const promptMappingResponse =
        await this.callPromptServiceToCreateMappings(promptMemoryMappings);
      const { count } = promptMappingResponse.data;
      logger.info(`Total prompt memory mappings created :: ${count}`);
    } catch (error) {
      logger.error('Error occurred in execute ::');
      logger.error(error.message);
      logger.error(error.stack);
    }
  }

  static create() {
    const service = new BackfillPromptMemoryMappings(Memory);
    return service;
  }
}

const instance = BackfillPromptMemoryMappings.create();
instance.execute();
