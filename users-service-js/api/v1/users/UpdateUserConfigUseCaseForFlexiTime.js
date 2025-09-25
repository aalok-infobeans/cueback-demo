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

  async updateWritingReminderBackgroundImageIndex(configData, body) {
    // config data is the current configuration stored in db.
    // body contains the new configuration coming from UI
    const newConfig = body;

    if (newConfig.writingReminder) {
      // checking if the current config has a writing reminder and background image index
      const existingWritingReminder = JSON.parse(
        configData.config.writingReminder
      );
      // if no writing reminders yet, we need to set default background image index as 1
      if (
        !existingWritingReminder ||
        !existingWritingReminder.currentBackgroundImageIndex
      ) {
        newConfig.writingReminder = JSON.parse(newConfig.writingReminder);
        newConfig.writingReminder.currentBackgroundImageIndex = 1;
      } else {
        // if writing reminder exists, we need to set the background image index from the existing config
        newConfig.writingReminder = JSON.parse(newConfig.writingReminder);
        newConfig.writingReminder.currentBackgroundImageIndex =
          existingWritingReminder.currentBackgroundImageIndex;
      }
      newConfig.writingReminder = JSON.stringify(newConfig.writingReminder);
    }
    return newConfig;
  }

  async execute() {
    const { body } = this.request;
    const { writingReminder } = body;
    if (writingReminder) {
      body.writingReminder = JSON.stringify(body.writingReminder);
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

        // logic to accomodate background image in writing reminder mails.
        const newConfig = await this.updateWritingReminderBackgroundImageIndex(
          configData,
          body
        );

        const updatedConfig = {
          ...newConfig,
        };

        Object.assign(configData.config, updatedConfig);
        // update the user config field with new object
        await this.updateUserConfigData({ configData, userID });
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
