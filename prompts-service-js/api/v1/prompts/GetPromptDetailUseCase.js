/* eslint-disable no-await-in-loop */
const HttpError = require('standard-http-error');
const BaseUseCase = require('../../BaseUseCase');
const { Prompt, Subprompt } = require('../../../models');
const { mapPromptDbResponseData } = require('../../../core/promptUtils');
const Role = require('../../../common/enumerations/Role');
const { decodeHashIDToSequenceID } = require('../../../core/hashidUtils');
const { envData } = require('../../../config/config');
const { setDataIntoCache, getCachedData } = require('../../../core/redisUtils');
const AppType = require('../../../common/enumerations/AppType');

const { CACHE_PREFIX } = envData;
const redisKey = `${CACHE_PREFIX}-Prompts`;

module.exports = class GetPromptDetailUseCase extends BaseUseCase {
  constructor(request, response, prompt, subprompt) {
    super(request, response);
    this.prompt = prompt;
    this.subprompt = subprompt;
    this.logger = this.logger.getContext('', {
      file: 'GetPromptDetailUseCase.js',
    });
  }

  validate(decodedPromptID) {
    if (!decodedPromptID) {
      throw new HttpError(400, this.request.t('INVALID_PROMPT_ID'));
    }
  }

  async getPromptAndSubpromptsFromDbForPromptId(predicate) {
    try {
      const response = await this.prompt.findAll({
        ...predicate,
        include: [
          {
            model: this.subprompt,
            required: false,
          },
        ],
      });

      // we cannot use 'raw:true' in findAll as it will not return associated data
      // hence we are using map to convert sequelize instance to plain object
      const plainResponse = response.map((promptInstance) => {
        const promptData = promptInstance.dataValues;

        if (promptData.Subprompts) {
          // Map subprompts to plain objects
          promptData.Subprompts = promptData.Subprompts.map(
            (subpromptInstance) => subpromptInstance.dataValues
          );
        }

        return promptData;
      });

      return plainResponse;
    } catch (error) {
      this.logger.error('Error occurred in getPromptFromDbForPromptId ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    try {
      const msgCode = 'DATA_SUCCESS';
      const { headers } = this.request;
      if (headers.apptype != AppType.MicroService) {
        const loggedInUser = this.request.user;
        await this.authorize(
          [Role.Alumni, Role.Superadmin, Role.Supervisor],
          loggedInUser,
          headers
        );
      }
      const { promptID } = this.request.params;

      const data = [];
      if (promptID) {
        const proptIDs = promptID.trim().split(',');
        for (let i = 0; i < proptIDs.length; i += 1) {
          let responseData;
          const decodePromptID = decodeHashIDToSequenceID(proptIDs[i]);
          const [decodedPromptID] = decodePromptID;
          this.validate(decodedPromptID);
          const predicate = {
            where: { is_deleted: false, id: +decodedPromptID },
          };
          if (decodedPromptID) {
            const cachedResult = await getCachedData(
              `${redisKey}-${decodedPromptID}`
            );
            if (cachedResult) {
              this.logger.debug(
                `serving key: ${redisKey}-${decodedPromptID} from cache`
              );
              data.push(cachedResult.prompt);
            } else {
              const prompt = await this.getPromptAndSubpromptsFromDbForPromptId(
                predicate
              );
              if (prompt && prompt.length) {
                responseData = mapPromptDbResponseData(prompt);
                const promptData = responseData[0];
                await setDataIntoCache(`${redisKey}-${decodedPromptID}`, {
                  prompt: promptData,
                });
                data.push(promptData);
              }
            }
          }
        }
      }

      if (data.length === 0) {
        return { data: [], msgCode: 'NO_DATA_FOUND' };
      }
      return { data, msgCode: 'DATA_SUCCESS' };
    } catch (error) {
      this.logger.error('Error occurred in GetPromptDetailUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new GetPromptDetailUseCase(
      request,
      response,
      Prompt,
      Subprompt
    );
    return useCase;
  }
};
