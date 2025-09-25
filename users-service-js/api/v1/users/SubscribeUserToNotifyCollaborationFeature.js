/* eslint-disable camelcase */
const BaseUseCase = require('../../BaseUseCase');
const {
  subscribeUserToCollaborationList,
} = require('../../../services/sendgrid/subscribeNewUser');
const { updateUserConfigDetails } = require('../../../query/rawQuery');
const { User } = require('../../../models');
const { deleteCachedData } = require('../../../core/redisUtils');
const { envData } = require('../../../config/config');

const { CACHE_PREFIX } = envData;
const redisKey = `${CACHE_PREFIX}-Users`;

module.exports = class SubscribeUserToNotifyCollaborationFeature extends (
  BaseUseCase
) {
  constructor(request, response, user) {
    super(request, response);
    this.user = user;
    this.logger = this.logger.getContext('', {
      file: 'SubscribeUserToNotifyCollaborationFeature.js',
    });
  }

  async getUserConfigData(userID) {
    try {
      const configData = await this.user.findOne({
        where: { cognito_uid: userID },
        raw: true,
        attributes: ['config'],
      });
      return configData;
    } catch (error) {
      this.logger.error('Error occurred in getUserConfigData ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async updateUserConfigData(configData) {
    try {
      const updateDataResult = await updateUserConfigDetails(configData);
      return updateDataResult;
    } catch (error) {
      this.logger.error('Error occurred in updateUserConfigData ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    try {
      let msgCode = 'NOT_ADDED_TO_LIST';
      const loggedInUser = this.request.user;
      const loggedInUserEmail = loggedInUser.email;
      const userID = loggedInUser.sub;
      const result = await subscribeUserToCollaborationList(loggedInUserEmail);
      if (result && result[0].statusCode == 202) {
        msgCode = 'USER_ADDED_TO_COLLABORATION_LIST';
        const configData = await this.getUserConfigData(userID);
        const body = {
          addedInCollaborationAvailableList: true,
        };
        const updatedConfig = {
          ...body,
        };
        Object.assign(configData.config, updatedConfig);
        await this.updateUserConfigData({ configData, userID });
        await deleteCachedData(`${redisKey}-${userID}`);
      }
      return {
        data: {},
        msgCode,
      };
    } catch (error) {
      this.logger.error(
        ' Error occurred in the SubscribeUserToNotifyCollaborationFeature ::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new SubscribeUserToNotifyCollaborationFeature(
      request,
      response,
      User
    );
    return useCase;
  }
};
