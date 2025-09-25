const HttpError = require('standard-http-error');
const BaseUseCase = require('../../BaseUseCase');
const {
  PromptUserInteractionScore,
  PromptInteractionLog,
} = require('../../../models');
const Role = require('../../../common/enumerations/Role');
const AppType = require('../../../common/enumerations/AppType');
const Platform = require('../../../common/enumerations/PlatformType');
const {
  calculatePromptInteractionLogCount,
  calculatePromptInteractionScore,
  mapDataForDB,
  getSequentialIDOfPrompt,
} = require('../../../core/interactionUtils');
const { getInteractionEventsCount } = require('../../../query/rawQuery');
const { callUserService } = require('../../../core/serviceCallUtils');
const { envData } = require('../../../config/config');

const { INTERNAL_CALL_USERNAME, INTERNAL_CALL_PASSWORD } = envData;

module.exports = class AddInteractionUseCase extends BaseUseCase {
  constructor(
    request,
    response,
    promptUserInteractionScore,
    promptInteractionLog
  ) {
    super(request, response);
    this.promptUserInteractionScore = promptUserInteractionScore;
    this.promptInteractionLog = promptInteractionLog;
    this.logger = this.logger.getContext('', {
      file: 'AddInteractionUseCase.js',
    });
  }

  async getInteractionLogCount(promptInteractions, userID) {
    try {
      const scoreData = calculatePromptInteractionLogCount(promptInteractions);
      const mappedScoreData = mapDataForDB(scoreData, userID);
      return mappedScoreData;
    } catch (error) {
      this.logger.error('Error occurred in getInteractionLogCount::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async addInteractionLog(mappedData) {
    try {
      const mapDataResult = await this.promptInteractionLog.bulkCreate(
        mappedData
      );
      return mapDataResult;
    } catch (error) {
      this.logger.error('Error occurred in addInteractionLog::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async addUpdateInteractionScore(scoreData) {
    try {
      await Promise.all(
        scoreData.map(async (item) => {
          await this.promptUserInteractionScore.upsert(item);
        })
      );
    } catch (error) {
      this.logger.error('Error occurred in addUpdateInteractionScore::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async addInteractionScore(userID, sequentialId) {
    try {
      const promptInteractionEventsCount = await getInteractionEventsCount({
        user_id: userID,
      });
      const interactionScore = calculatePromptInteractionScore(
        promptInteractionEventsCount,
        sequentialId
      );
      await this.addUpdateInteractionScore(interactionScore);

      return interactionScore;
    } catch (error) {
      this.logger.error('Error occurred in addInteractionScore::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async getSequentialId(userID) {
    try {
      const headers = {
        username: INTERNAL_CALL_USERNAME,
        password: INTERNAL_CALL_PASSWORD,
        apptype: AppType.MicroService,
        platform: Platform.Other,
      };
      const requestParams = {
        endPoint: `/v1/users/sequentialId/${userID}`,
        headers,
      };
      const result = await callUserService(requestParams);
      if (result) {
        return result.data.id;
      }
      return null;
    } catch (error) {
      this.logger.error('Error occurred in getSequentialId::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  validate(promptInteractions) {
    const promptIDs = getSequentialIDOfPrompt(promptInteractions);
    if (promptIDs.length > 0) {
      throw new HttpError(
        400,
        this.request.t(`Invalid Prompt IDs ${promptIDs.join(',')}`)
      );
    }
  }

  async execute() {
    const { body, headers } = this.request;
    const loggedInUser = this.request.user;
    const userID = loggedInUser.sub;
    await this.authorize(
      [Role.Alumni, Role.Superadmin, Role.Supervisor],
      loggedInUser,
      headers
    );
    try {
      const { promptInteractions } = body;
      this.validate(promptInteractions);
      const sequentialId = await this.getSequentialId(userID);
      const interactionCount = await this.getInteractionLogCount(
        promptInteractions,
        userID
      );
      await this.addInteractionLog(interactionCount);
      await this.addInteractionScore(userID, sequentialId);

      return { msgCode: 'INTERACTION_ADDED' };
    } catch (error) {
      this.logger.error(
        'Error occurred in AddInteractionUseCase ::',
        error.message
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new AddInteractionUseCase(
      request,
      response,
      PromptUserInteractionScore,
      PromptInteractionLog
    );
    return useCase;
  }
};
