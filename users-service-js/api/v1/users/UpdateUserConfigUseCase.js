/* eslint-disable camelcase */
const BaseUseCase = require('../../BaseUseCase');
const { User } = require('../../../models');
const Role = require('../../../common/enumerations/Role');
const { updateUserConfigDetails } = require('../../../query/rawQuery');
const { mapResponseData } = require('../../../core/usersUtils');
const {
  setDataIntoCache,
  deleteCachedData,
} = require('../../../core/redisUtils');
const { envData } = require('../../../config/config');

const { CACHE_PREFIX } = envData;
const redisKey = `${CACHE_PREFIX}-Users`;

module.exports = class UpdateUserConfigUseCase extends BaseUseCase {
  constructor(request, response, user) {
    super(request, response);
    this.user = user;
    this.logger = this.logger.getContext('', {
      file: 'UpdateUserConfigUseCase.js',
    });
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

  async getUserAndCacheIt(userID) {
    try {
      const usersData = await this.findUser(userID);
      const data = mapResponseData([usersData]);
      await setDataIntoCache(`${redisKey}-${userID}`, {
        data,
      });
    } catch (error) {
      this.logger.error('Error occurred in getUserAndCacheIt  ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async findUser(userID) {
    try {
      const userDetailObj = await this.user.findOne({
        where: { cognito_uid: userID },
        raw: true,
      });
      return userDetailObj;
    } catch (error) {
      this.logger.error('Error occurred in findUser ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    const { body } = this.request;
    const { emailPreferences } = body;

    if (emailPreferences && emailPreferences.writingReminders) {
      emailPreferences.writingReminders.startDate = new Date().toISOString();
    }

    const loggedInUser = this.request.user;
    await this.authorize(
      [Role.Alumni, Role.Superadmin, Role.Supervisor],
      loggedInUser
    );
    const userID = loggedInUser.sub;
    let msgCode = 'RECORD_NOT_FOUND';
    try {
      const configData = await this.getUserConfigData(userID);
      if (configData) {
        msgCode = 'DATA_UPDATED';
        const updatedConfig = {
          ...configData.config,
          ...body,
          ...(body.emailPreferences && {
            emailPreferences: {
              ...configData.config.emailPreferences,
              ...body.emailPreferences,
            },
          }),
        };

        // update the user config field with new object
        await this.updateUserConfigData({ configData: updatedConfig, userID });
        await deleteCachedData(`${redisKey}-${userID}`);
        await this.getUserAndCacheIt(userID);
      }

      this.logger.info(`Update User Data :: ${JSON.stringify(configData)}`);
      return {
        data: {},
        msgCode,
      };
    } catch (error) {
      this.logger.error('Error occurred in UpdateUserConfigUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new UpdateUserConfigUseCase(request, response, User);
    return useCase;
  }
};
