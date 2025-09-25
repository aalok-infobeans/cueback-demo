const HttpError = require('standard-http-error');
const { decodeHashIDToSequenceID } = require('../../../core/hashidUtils');
const { Memory } = require('../../../models');
const {
  getAllPromptResponseMemories,
} = require('../../../core/memoryResource');
const contextLogger = require('../../../core/logger');
const NoAuthBaseUseCase = require('../../NoAuthBaseUseCase');

const logger = contextLogger.getContext('', {
  file: 'GetPromptResponseMemoriesUseCase.js',
});

module.exports = class GetPromptResponseMemoriesUseCase extends (
  NoAuthBaseUseCase
) {
  constructor(request, response, memory) {
    super(request, response);
    this.request = request;
    this.response = response;
    this.memory = memory;
  }

  async validatePromptID(decodePromptID) {
    if (!decodePromptID.length) {
      throw new HttpError(400, this.request.t('INVALID_PROMPT_ID'));
    }
  }

  async execute() {
    try {
      const { promptID } = this.request.params;
      const decodePromptID = decodeHashIDToSequenceID(promptID);
      await this.validatePromptID(decodePromptID);
      const [decodedPromptID] = decodePromptID;

      const memories = await getAllPromptResponseMemories(
        decodedPromptID,
        'updated_at' // picking up the most recent memories
      );

      return {
        data: memories,
        msgCode: 'DATA_SUCCESS',
      };
    } catch (error) {
      logger.error('Error occurred in GetPromptResponseMemoriesUseCase ::');
      logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new GetPromptResponseMemoriesUseCase(
      request,
      response,
      Memory
    );
    return useCase;
  }
};
