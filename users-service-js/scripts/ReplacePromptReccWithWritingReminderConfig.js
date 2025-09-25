/* eslint-disable no-await-in-loop */
/* eslint-disable no-restricted-syntax */
const { Op } = require('sequelize');
const { Sequelize } = require('sequelize');
const { User } = require('../models');

const contextLogger = require('../core/logger');

const logger = contextLogger.getContext('', {
  file: 'ReplacePromptReccWithWritingReminderConfig.js',
});

class ReplacePromptReccWithWritingReminderConfig {
  constructor(user) {
    this.user = user;
  }

  async execute() {
    try {
      const users = await User.findAll({
        where: Sequelize.literal("`config`->'$.promptRecommendation' = true"),
      });

      const currentDate = new Date().toISOString();
      let successfulUpdates = 0;
      for (const user of users) {
        try {
          const { config } = user;

          if (config.writingReminder) {
            delete config.promptRecommendation;
          } else {
            config.writingReminder = JSON.stringify({
              frequency: 1,
              startDate: currentDate,
              starterEmailSent: true,
            });
            delete config.promptRecommendation;
          }

          await this.user.update(
            { config },
            {
              where: {
                id: user.id,
              },
            }
          );
          logger.info(`Succesfully updated config for ${user.primary_email}`);
          successfulUpdates += 1;
        } catch (error) {
          logger.error(
            `Error occured in updating ${user.primary_email} due to ${error.message}`
          );
        }
      }
      logger.info(`Total users to be updated : ${users.length}`);
      logger.info(`Total succesful updates : ${successfulUpdates}`);
    } catch (error) {
      logger.error('Error occured in execute:', error);
    }
  }

  static create() {
    const service = new ReplacePromptReccWithWritingReminderConfig(User);
    return service;
  }
}

const instance = ReplacePromptReccWithWritingReminderConfig.create();
instance.execute();
