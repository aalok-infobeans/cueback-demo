/* eslint-disable no-await-in-loop */
/* eslint-disable no-restricted-syntax */
const readline = require('readline');
const { User } = require('../models');
const db = require('../models');
const contextLogger = require('../core/logger');
const UserStatusType = require('../common/enumerations/UserStatusType');

const logger = contextLogger.getContext('', {
  file: 'UpdateWelcomeSeriesAsCompletedForVerifiedUsers.js',
});

class UpdateWelcomeSeriesAsCompletedForVerifiedUsers {
  constructor(user) {
    this.user = user;
  }

  async promptUserForConfirmation(numUsers) {
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });

    return new Promise((resolve) => {
      rl.question(
        `Found ${numUsers} users to update. Do you want to proceed? (yes/no) `,
        (answer) => {
          rl.close();
          resolve(answer.toLowerCase() === 'yes');
        }
      );
    });
  }

  async getVerifiedUsers() {
    try {
      const verifiedUsers = this.user.findAll({
        where: { status: UserStatusType.Active },
        attributes: ['id', 'cognito_uid', 'config', 'primary_email'],
        raw: true,
      });
      return verifiedUsers;
    } catch (error) {
      logger.error(`Error occured in getVerifiedUsers : ${error.message}`);
      logger.error(error.stack);
    }
    return null;
  }

  async markWelcomeSeriesAsCompleted(verifiedUsers) {
    for (const user of verifiedUsers) {
      const updatedConfig = user.config;
      updatedConfig.welcomeSeries = {
        first: true,
        second: true,
        third: true,
      };
      const response = await this.user.update(
        {
          config: updatedConfig,
        },
        {
          where: { cognito_uid: user.cognito_uid },
          silent: true,
        }
      );
      if (response) {
        logger.info(`Updated config for user ${user.primary_email}`);
      }
    }
  }

  async execute() {
    const verifiedUsers = await this.getVerifiedUsers();
    const numUsers = verifiedUsers.length;
    const proceed = await this.promptUserForConfirmation(numUsers);
    if (proceed) {
      await this.markWelcomeSeriesAsCompleted(verifiedUsers);
      logger.info('All relevant users have been updated successfully');
    } else {
      logger.info('Operation aborted by user');
    }
  }

  static create() {
    return new UpdateWelcomeSeriesAsCompletedForVerifiedUsers(User);
  }
}

UpdateWelcomeSeriesAsCompletedForVerifiedUsers.create().execute();
