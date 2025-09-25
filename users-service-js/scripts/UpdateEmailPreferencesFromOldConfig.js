/* eslint-disable no-await-in-loop */
/* eslint-disable no-restricted-syntax */
const readline = require('readline');
const { User } = require('../models');
const db = require('../models');
const contextLogger = require('../core/logger');

const logger = contextLogger.getContext('', {
  file: 'UpdateEmailPreferencesFromOldConfig.js',
});

class UpdateEmailPreferencesFromOldConfig {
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

  async getUsersWithWritingReminder() {
    return db.sequelize.query(
      "SELECT cognito_uid, config FROM user WHERE JSON_EXTRACT(config, '$.writingReminder') IS NOT NULL",
      {
        type: db.sequelize.QueryTypes.SELECT,
      }
    );
  }

  async updateUserConfigs(users) {
    for (const user of users) {
      const { config } = user;

      if (
        config &&
        config.writingReminder &&
        config.writingReminder !== false
      ) {
        const writingReminder = JSON.parse(config.writingReminder);

        const emailPreferences = {
          ...config.emailPreferences,
          writingReminders: {
            frequency: writingReminder.frequency,
            startDate: writingReminder.startDate,
          },
          memoryActivities: true,
          generalUpdates: true,
          newOffers: true,
        };

        // Remove the old writingReminder key
        delete config.writingReminder;

        // Add the new emailPreferences key
        config.emailPreferences = emailPreferences;

        // Update the user config in the database
        await this.user.update(
          { config },
          { where: { cognito_uid: user.cognito_uid }, silent: true }
        );

        logger.info(`Updated config for user ${user.cognito_uid}`);
      }
    }
  }

  async execute() {
    try {
      const users = await this.getUsersWithWritingReminder();
      const numUsers = users.length;
      if (numUsers === 0) {
        logger.info('No users found to update');
        return;
      }

      const proceed = await this.promptUserForConfirmation(numUsers);
      if (proceed) {
        await this.updateUserConfigs(users);
        logger.info(
          'All relevant user configs have been updated successfully.'
        );
      } else {
        logger.info('Operation aborted by the user.');
      }
    } catch (error) {
      logger.error(
        `Error occured while updating the user configs : ${error.message}`
      );
    }
  }

  static create() {
    const service = new UpdateEmailPreferencesFromOldConfig(User);
    return service;
  }
}

const service = UpdateEmailPreferencesFromOldConfig.create();
service.execute();
