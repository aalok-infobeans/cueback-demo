const { Op, literal } = require('sequelize');
const { callReccEngine } = require('../../../core/serviceCallUtils');
const { mapPromptDbResponseDataforcron } = require('../../../core/promptUtils');
const BaseUseCase = require('../../BaseUseCase');
const Role = require('../../../common/enumerations/Role');
const AppType = require('../../../common/enumerations/AppType');
const { Prompt } = require('../../../models');

module.exports = class GetRecommendedPromptUseCase extends BaseUseCase {
  constructor(request, response, prompt) {
    super(request, response, prompt);
    this.prompt = prompt;
    this.logger = this.logger.getContext('', { file: 'GetRecommendedPrompt' });
  }

  async getRandomPrompts(numPrompts, excludeIds = []) {
    const options = {
      order: literal('RAND()'),
      limit: numPrompts,
      where: {
        id: {
          [Op.notIn]: excludeIds,
        },
      },
      raw: true,
    };
    const prompts = await this.prompt.findAll(options);
    return prompts;
  }

  async getRecommendedPrompts(userId, count) {
    try {
      // const sequentialId = decodeHashIDToSequenceID(userId);
      this.logger.info('getRecommendedPrompts function started.');
      // call recc engine for the userId first.
      const reccEngineParams = {
        endPoint: `prompts/${userId}?count=${count}`,
        methodName: 'GET',
        requestBody: { count },
      };
      // const response = await callReccEngine(reccEngineParams);
      // recommendation engine service is down so stopped above
      const response = [];
      const recommendedList = response.data ? response.data : [];
      const { message } = response;

      const reccLen = recommendedList ? recommendedList.length : 0;
      this.logger.info(
        `Message from prompt reccommendation engine: ${message}`
      );

      const promptIds = [];
      if (reccLen > 0) {
        recommendedList.map((item) => {
          promptIds.push(item.itemID);
          return item.itemID;
        });
      }
      let recommendedPrompts = [];

      if (promptIds.length > 0) {
        recommendedPrompts = await this.prompt.findAll({
          where: { id: promptIds },
        });
      }

      let prompts = recommendedPrompts;
      if (recommendedPrompts.length < count) {
        const remainingCount = count - recommendedPrompts.length;
        const randomPrompts = await this.getRandomPrompts(
          remainingCount,
          promptIds
        );
        prompts = prompts.concat(randomPrompts);
      }
      this.logger.info(
        `Processing ${prompts.length} prompts for the request. Out of which ${recommendedPrompts.length} are recommended prompts from recc engine.`
      );

      this.logger.info('getRecommendedPrompts function ended.');
      return prompts;
    } catch (error) {
      this.logger.error(
        `An error occurred in getRecommendedPrompts: ${error.message}`
      );
      throw error;
    }
  }

  async execute() {
    const { apptype } = this.request.headers;
    const { headers } = this.request;
    if (apptype != AppType.MicroService) {
      const loggedInUser = this.request.user;
      await this.authorize(
        [Role.Alumni, Role.Superadmin, Role.Supervisor],
        loggedInUser,
        headers
      );
    }

    let msgCode = 'DATA_SUCCESS';
    let responseData = [];
    const { count } = this.request.params;
    const { userID } = this.request.body;
    try {
      const prompts = await this.getRecommendedPrompts(userID, count);
      if (prompts && prompts.length) {
        responseData = mapPromptDbResponseDataforcron(prompts);
      } else {
        msgCode = 'NO_DATA_FOUND';
      }
      return { data: responseData, msgCode };
    } catch (error) {
      this.logger.error('Error occurred in GetRecommendedPromptUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    return new GetRecommendedPromptUseCase(request, response, Prompt);
  }
};
