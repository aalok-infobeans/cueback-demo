const BaseUseCase = require('../../BaseUseCase');
const Role = require('../../../common/enumerations/Role');
const AppType = require('../../../common/enumerations/AppType');
const {
  getUnansweredOnboardingPromptsIds,
} = require('../../../query/rawQuery');
const { envData } = require('../../../config/config');
const { Prompt, PromptMemory, Subprompt } = require('../../../models');
const { setDataIntoCache, getCachedData } = require('../../../core/redisUtils');
const { mapPromptDbResponseData } = require('../../../core/promptUtils');
const { decodeHashIDToSequenceIDNumber } = require('../../../core/hashidUtils');

const { CACHE_PREFIX } = envData;
const redisKey = `${CACHE_PREFIX}-Prompts`;

module.exports = class GetOnboardingPromptsUseCase extends BaseUseCase {
  constructor(requset, response, prompt, promptMemory) {
    super(requset, response);
    this.prompt = prompt;
    this.promptMemory = promptMemory;
    this.logger = this.logger.getContext('', {
      file: 'GetOnboardingPromptsUseCase.js',
    });
  }

  async buildPromptDataFromCacheAndDB(promptIds) {
    const data = [];
    const promptIdsNotInCache = [];
    // fill data array with cached data first.
    for (let i = 0; i < promptIds.length; i += 1) {
      const key = promptIds[i];
      // eslint-disable-next-line no-await-in-loop
      const cachedResult = await getCachedData(`${redisKey}-${key}`);
      // check if id is present in cache. If yes, remove them from the list
      if (cachedResult) {
        this.logger.info(`serving key: ${redisKey}-${key} from prompts cache `);
        data.push(cachedResult.prompt);
      } else {
        // add the id in not found in cache list
        promptIdsNotInCache.push(key);
      }
    }

    // for ids not found in cache, fetch them from DB, put them in data array and cache them
    if (promptIdsNotInCache.length > 0) {
      // the remaining ids are not present in cache. Fetch them from DB
      const response = await this.prompt.findAll({
        where: {
          id: promptIdsNotInCache,
        },
        include: [{ model: Subprompt, required: false }],
        order: [
          ['onboarding_prompt_age', 'ASC'],
          [Subprompt, 'id', 'ASC'],
        ],
      });

      const plainResponse = response.map((promptInstance) => {
        const promptData = promptInstance.dataValues;
        if (promptData.Subprompts) {
          promptData.Subprompts = promptData.Subprompts.map(
            (subpromptInstance) => subpromptInstance.dataValues
          );
        }
        return promptData;
      });
      const responseData = mapPromptDbResponseData(plainResponse);
      // cache the response
      responseData.map(async (prompt) => {
        const decodedPromptId = decodeHashIDToSequenceIDNumber(prompt.promptID);
        await setDataIntoCache(`${redisKey}-${decodedPromptId}`, { prompt });
      });
      data.push(...responseData);
    }

    return data;
  }

  async execute() {
    try {
      const { headers } = this.request;
      let userID;
      if (headers.apptype != AppType.MicroService) {
        const loggedInUser = this.request.user;
        userID = loggedInUser.sub;
        await this.authorize(
          [Role.Alumni, Role.Superadmin, Role.Supervisor],
          loggedInUser,
          headers
        );
      } else {
        // For the internal service call, userid should pass in the request headers
        userID = headers.userid;
      }

      // get mandatory unanswered onboarding prompts
      const unansweredOnboardingPromptsIds =
        await getUnansweredOnboardingPromptsIds({
          user_id: userID,
        });
      const onboardingPromptsData = await this.buildPromptDataFromCacheAndDB(
        unansweredOnboardingPromptsIds
      );

      if (onboardingPromptsData.length > 0) {
        return {
          data: onboardingPromptsData,
          msgCode: 'DATA_SUCCESS',
        };
      }
      return { msgCode: 'NO_DATA_FOUND' };
    } catch (error) {
      this.logger.error('Error occurred in GetOnboardingPromptsUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new GetOnboardingPromptsUseCase(
      request,
      response,
      Prompt,
      PromptMemory
    );
    return useCase;
  }
};
