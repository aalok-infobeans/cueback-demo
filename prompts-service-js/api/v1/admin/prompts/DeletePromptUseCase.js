const HttpError = require('standard-http-error');
const BaseUseCase = require('../../../BaseUseCase');
const { Prompt } = require('../../../../models');
const Role = require('../../../../common/enumerations/Role');
const { decodeHashIDToSequenceID } = require('../../../../core/hashidUtils');
const { deleteCachedData } = require('../../../../core/redisUtils');
const { deleteIndex } = require('../../../../core/typesenseUtils');
const { envData } = require('../../../../config/config');

const { CACHE_PREFIX, ENABLE_GLOBAL_SEARCH = 0 } = envData;
const redisKey = `${CACHE_PREFIX}-Prompts`;

module.exports = class DeletePromptUseCase extends BaseUseCase {
  constructor(request, response, prompt) {
    super(request, response);
    this.prompt = prompt;
    this.logger = this.logger.getContext('', {
      file: 'DeletePromptUseCase.js',
    });
  }

  validate(decodePromptID) {
    const { promptID } = this.request.params;
    if (promptID && !decodePromptID.length) {
      throw new HttpError(400, this.request.t('INVALID_PROMPT_ID'));
    }
  }

  async execute() {
    let msgCode;
    const loggedInUser = this.request.user;
    const { promptID } = this.request.params;
    const { headers } = this.request;
    await this.authorize(
      [Role.Superadmin, Role.Supervisor],
      loggedInUser,
      headers
    );

    const decodePromptID = decodeHashIDToSequenceID(promptID);
    this.validate(decodePromptID);
    const [decodedPromptID] = decodePromptID;
    try {
      const isPrompt = await this.findPrompt(decodedPromptID);
      if (isPrompt) {
        const isPromptDelete = await this.prompt.update(
          { is_deleted: true },
          {
            where: { id: +decodedPromptID },
          }
        );
        if (isPromptDelete && isPromptDelete[0] === 1) {
          await deleteCachedData(`${redisKey}-${decodedPromptID}`);
          msgCode = 'PROMPT_DELETED';
          if (+ENABLE_GLOBAL_SEARCH) {
            // Delete memory Index from typesense
            await deleteIndex({
              collectionName: 'prompt',
              documentID: promptID,
            });
          }
        } else {
          msgCode = 'RECORD_NOT_FOUND';
        }
      } else {
        msgCode = 'RECORD_NOT_FOUND';
      }

      return { data: {}, msgCode };
    } catch (error) {
      this.logger.error('Error occurred in DeletePromptUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async findPrompt(promptID) {
    try {
      const isPrompt = await this.prompt.findOne({
        where: { id: +promptID },
      });
      return isPrompt;
    } catch (error) {
      this.logger.error(
        'Error occurred in findPrompt of DeletePromptUseCase::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new DeletePromptUseCase(request, response, Prompt);
    return useCase;
  }
};
