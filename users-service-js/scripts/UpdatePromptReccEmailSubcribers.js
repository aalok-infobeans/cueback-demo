/* eslint-disable no-param-reassign */
/* eslint-disable no-restricted-syntax */
/* eslint-disable no-await-in-loop */
const { User, UserEmailSubscribe } = require('../models');
const contextLogger = require('../core/logger');

const logger = contextLogger.getContext('', {
  file: 'UpdatePromptReccEmailSubscribers.js',
});

const PromptOfTheWeekSubscriptionId = 2;

class UpdatePromptReccEmailSubscribers {
  constructor(user, useremailsubscribe) {
    this.user = user;
    this.userEmailSubscriber = useremailsubscribe;
  }

  async getUsersWithPromptOfTheWeekSubscription() {
    try {
      const users = await this.user.findAll({
        include: [
          {
            model: this.userEmailSubscriber,
            where: {
              subscription_id: PromptOfTheWeekSubscriptionId,
              is_subscribed: 'yes',
            },
          },
        ],
      });
      return users;
    } catch (error) {
      logger.error(
        'Error occurred in getUsersWithPromptOfTheWeekSubscription during DB call ::'
      );
      logger.error(`Error fetching users: ${error.message}`);
      throw error;
    }
  }

  async execute() {
    try {
      const usersWithPromptEmailSubscription =
        await this.getUsersWithPromptOfTheWeekSubscription();
      if (usersWithPromptEmailSubscription.length === 0) {
        logger.info('No users to update');
        return;
      }
      const report = [];

      for (const user of usersWithPromptEmailSubscription) {
        try {
          logger.info(`Updating config object for user : ${user.cognito_uid}`);
          const { config } = user;
          config.promptRecommendation = true;
          await this.user.update(
            {
              config,
            },
            {
              where: {
                cognito_uid: user.cognito_uid,
              },
            }
          );
          logger.info(`Updated config object for user : ${user.cognito_uid}`);
          report.push({
            cognito_uid: user.cognito_uid,
            status: 'Update successful',
            error: null,
          });
        } catch (error) {
          logger.info(
            `Error occurred while updating config object for user : ${user.cognito_uid}`
          );
          logger.error(error.message);
          report.push({
            cognito_uid: user.cognito_uid,
            status: 'Update failed',
            error: error.message,
          });
        }
      }

      logger.info(
        `Total users to be updated : ${usersWithPromptEmailSubscription.length}`
      );
      logger.info(
        `Total successful updates : ${
          report.filter((item) => item.status === 'Update successful').length
        }`
      );
      const reportString = JSON.stringify(report, null, 2);
      logger.info(`Report: ${reportString}`);
    } catch (error) {
      logger.error('Error occurred in execute ::');
      logger.error(error.stack);
      throw error;
    }
  }

  static create() {
    const script = new UpdatePromptReccEmailSubscribers(
      User,
      UserEmailSubscribe
    );
    return script;
  }
}

const script = UpdatePromptReccEmailSubscribers.create();
script.execute();
