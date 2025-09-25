/* eslint-disable no-await-in-loop */
const { User } = require('../../models/usermodels');
const contextLogger = require('../../core/logger');
const { callSendgridApiToFetchUser } = require('../../core/serviceCallUtils');
const NotificationType = require('../../common/enumerations/NotificationType');
const {
  updateUnsubscribeUserConfigData,
  updateUnsubscribeUserConfigForBooleanData,
} = require('../../query/rawQuery');
const Cognito = require('../cognito/CognitoAuthControls');
const { deleteCachedData } = require('../../core/redisUtils');
const { envData } = require('../../config/config');

const { CACHE_PREFIX } = envData;
const redisKey = `${CACHE_PREFIX}-Users`;
const logger = contextLogger.getContext('', {
  file: 'UpdateUnsubscribeUserConfig.js',
});
const {
  PROMPT_RECOMMENDATION_UNSUBSCRIBE_GROUP_ID,
  WRITING_REMINDERS_UNSUBSCRIBE_GROUP_ID,
} = envData;

module.exports = class UpdateUnsubscribeUserConfig {
  constructor(user, cognito) {
    this.user = user;
    this.cognito = cognito;
  }

  async fetchUnsubscribeUserFromSendgrid() {
    try {
      const response = await callSendgridApiToFetchUser();
      return response;
    } catch (error) {
      logger.error('Error occurred in the fetchUnsubscribeUserFromSendgrid ::');
      logger.error(error.stack);
      throw error;
    }
  }

  async findUser(email) {
    const checkUser = await this.user.findAll({
      where: { primary_email: email },
      attributes: [['cognito_uid', 'cognitoUID']],
      raw: true,
    });
    return checkUser;
  }

  async cognitoGetUserDetails(email) {
    try {
      const response = await this.cognito.getUserDetails(email);
      return response;
    } catch (error) {
      this.logger.error('Error occurred in cognitoGetUserDetails ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async updateUserConfigSettings(unSubscribeUserList) {
    try {
      for (let i = 0; i < unSubscribeUserList.length; i += 1) {
        const groupID = unSubscribeUserList[i].group_id;
        const { email } = unSubscribeUserList[i];
        if (groupID == +WRITING_REMINDERS_UNSUBSCRIBE_GROUP_ID) {
          const reqData = {
            key: NotificationType.WritingReminder,
            value: '{}',
          };

          const checkUserExist = await this.findUser(email);
          if (checkUserExist && checkUserExist.length == 1) {
            const { cognitoUID } = checkUserExist[0];
            reqData.userID = cognitoUID;
            await updateUnsubscribeUserConfigData(reqData);
            await deleteCachedData(`${redisKey}-${reqData.userID}`);
          }
          if (checkUserExist && checkUserExist.length > 1) {
            const checkUserAtConito = await this.cognitoGetUserDetails(email);
            const { Username } = checkUserAtConito;
            reqData.userID = Username;
            await updateUnsubscribeUserConfigData(reqData);
            await deleteCachedData(`${redisKey}-${reqData.userID}`);
          }
        } else if (groupID == +PROMPT_RECOMMENDATION_UNSUBSCRIBE_GROUP_ID) {
          const reqData = {
            key: NotificationType.PromptRecommendation,
            value: false,
          };
          const checkUserExist = await this.findUser(email);
          if (checkUserExist && checkUserExist.length == 1) {
            const { cognitoUID } = checkUserExist[0];
            reqData.userID = cognitoUID;
            await updateUnsubscribeUserConfigForBooleanData(reqData);
            await deleteCachedData(`${redisKey}-${reqData.userID}`);
          }
          if (checkUserExist && checkUserExist.length > 1) {
            const checkUserAtConito = await this.cognitoGetUserDetails(email);
            const { Username } = checkUserAtConito;
            reqData.userID = Username;
            await updateUnsubscribeUserConfigForBooleanData(reqData);
            await deleteCachedData(`${redisKey}-${reqData.userID}`);
          }
        }
      }
    } catch (error) {
      logger.error('Error occurred in the updateUserConfigSettings ::');
      logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    try {
      const unSubscribeUserList = await this.fetchUnsubscribeUserFromSendgrid();
      if (unSubscribeUserList && unSubscribeUserList.length) {
        await this.updateUserConfigSettings(unSubscribeUserList);
      }
    } catch (error) {
      logger.error(' Error occurred in the UpdateUnsubscribeUserConfig ::');
      logger.error(error.stack);
      throw error;
    }
  }

  static create() {
    const service = new UpdateUnsubscribeUserConfig(User, Cognito);
    return service;
  }
};
