/* eslint-disable no-await-in-loop */
const { User } = require('../models');
const contextLogger = require('../core/logger');
const UserStatusType = require('../common/enumerations/UserStatusType');
const ProviderType = require('../common/enumerations/ProviderType');
const {
  confirmUserAccount,
} = require('../services/cognito/CognitoAuthControls');

const logger = contextLogger.getContext('', {
  file: 'UpdateConfirmationStatusOnCognito.js',
});

/*
 * Run once only
 * This Script will update the value of status field cognito and local db user table.
 * The command to run this script is::  'node ./scripts/UpdateConfirmationStatusOnCognito.js'
 */
class UpdateConfirmationStatusOnCognito {
  constructor(user) {
    this.user = user;
  }

  async getAllUsers() {
    try {
      const users = await this.user.findAll({
        where: {
          status: UserStatusType.InActive,
          provider_name: ProviderType.Cognito,
        },
        attributes: [
          ['id', 'id'],
          ['cognito_uid', 'userID'],
          ['provider_name', 'providerName'],
          ['primary_email', 'email'],
        ],
        raw: true,
      });

      return users;
    } catch (error) {
      logger.error('Error occurred in getAllUsers during DB call ::');
      logger.error(error.stack);
      throw error;
    }
  }

  async updateStatus(sub) {
    try {
      const result = await this.user.update(
        {
          status: UserStatusType.ActiveWithLimitedAccess,
        },
        { where: { cognito_uid: sub } }
      );
      logger.info(
        `Data updated in DB for cognitoID: ${sub} success result: ${result}`
      );
      return result;
    } catch (error) {
      logger.error('Error occurred in updateStatus ::');
      logger.error(error.stack);
    }
  }

  async updateUserData(users) {
    try {
      for (let i = 0; i < users.length; i += 1) {
        const { userID, email } = users[i];
        logger.info(`updateUserData for email::${email}`);
        const result = await confirmUserAccount(email);
        logger.info(`cognito result::${result}`);
        await this.updateStatus(userID);
      }
    } catch (error) {
      logger.error('Error occurred in updateUserData ::');
      logger.error(error.stack);
    }
  }

  async execute() {
    try {
      const users = await this.getAllUsers();
      if (users && users.length) {
        await this.updateUserData(users);
      }
    } catch (error) {
      logger.error(' Error occurred in the execute ::');
      logger.error(error.stack);
    }
  }

  static create() {
    const service = new UpdateConfirmationStatusOnCognito(User);
    return service;
  }
}

const instance = UpdateConfirmationStatusOnCognito.create();
instance.execute();
