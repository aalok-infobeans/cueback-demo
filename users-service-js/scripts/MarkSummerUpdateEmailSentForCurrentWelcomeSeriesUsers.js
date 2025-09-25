/* eslint-disable no-await-in-loop */
/* eslint-disable no-restricted-syntax */
const readline = require('readline');
const { Op } = require('sequelize');
const { User } = require('../models');
const db = require('../models');
const contextLogger = require('../core/logger');

const logger = contextLogger.getContext('', {
  file: 'MarkSummerUpdateEmailSentForCurrentWelcomeSeriesUsers.js',
});

class MarkSummerUpdateEmailSentForCurrentWelcomeSeriesUsers {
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

  async fetchUsers() {
    const users = await this.user.findAll({
      where: {
        [Op.or]: [
          {
            [Op.and]: [
              { 'config.welcomeSeries.first': true },
              { 'config.welcomeSeries.second': false },
              { 'config.welcomeSeries.third': false },
            ],
          },
          {
            [Op.and]: [
              { 'config.welcomeSeries.first': true },
              { 'config.welcomeSeries.second': true },
              { 'config.welcomeSeries.third': false },
            ],
          },
        ],
      },
      attributes: ['primary_email'], // Fetch only primary_email
    });

    return users;
  }

  async updateUsers(primaryEmails) {
    const [numberOfAffectedRows] = await this.user.update(
      {
        is_summer_update_sent: true,
      },
      {
        where: {
          primary_email: {
            [Op.in]: primaryEmails,
          },
        },
      }
    );
    logger.info(
      `Updated is_summer_update_sent to 1 for ${numberOfAffectedRows} users`
    );
  }

  async execute() {
    try {
      const currentWelcomeSeriesUsers = await this.fetchUsers();
      const numUsers = currentWelcomeSeriesUsers.length;
      if (numUsers === 0) {
        logger.info('No users found to update');
        return;
      }
      const proceed = await this.promptUserForConfirmation(numUsers);
      if (proceed) {
        const primaryEmails = currentWelcomeSeriesUsers.map((user) => {
          return user.primary_email;
        });
        await this.updateUsers(primaryEmails);
        logger.info(`Following users are updated`);
        logger.info(primaryEmails.join(', '));
      } else {
        logger.info('Operation aborted by the admin');
      }
    } catch (error) {
      logger.error(`Error occured in executing the script ${error.message}`);
      logger.error(error.stack);
    }
  }

  static create() {
    const service = new MarkSummerUpdateEmailSentForCurrentWelcomeSeriesUsers(
      User
    );
    return service;
  }
}

const service = MarkSummerUpdateEmailSentForCurrentWelcomeSeriesUsers.create();
service.execute();
