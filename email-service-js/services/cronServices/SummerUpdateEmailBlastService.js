/* eslint-disable no-await-in-loop */
/* eslint-disable no-restricted-syntax */
const { Op, Sequelize } = require('sequelize');
const Notification = require('../../common/enumerations/Notification');
const { User } = require('../../models/usermodels');
const EmailService = require('../email/SendgridEmailByDynamicTemplate');
const contextLogger = require('../../core/logger');
const UserStatusType = require('../../common/enumerations/UserStatusType');

const logger = contextLogger.getContext('', {
  file: 'SummerUpdateEmailBlastService.js',
});

module.exports = class SummerUpdateEmailBlastService {
  constructor(user, emailService) {
    this.emailService = emailService;
    this.user = user;
  }

  // returns users verified in the last hour window
  // does not take date in account - only checks the time of day
  async fetchUsers() {
    // Get the current time
    const currentDateTime = new Date();

    // Set to the end of the previous hour if it's just past the hour
    if (currentDateTime.getMinutes() > 0) {
      currentDateTime.setHours(currentDateTime.getHours() - 1);
    }

    // Adjust the time to the start of the hour
    currentDateTime.setMinutes(0, 0, 0);

    // Calculate the start and end times of the window
    const windowEndDateTime = new Date(currentDateTime);
    windowEndDateTime.setHours(windowEndDateTime.getHours() + 1, 0, 0, 0); // Set end time to the end of the hour

    const windowStartDateTime = new Date(currentDateTime); // Start time is the start of the hour

    // Adjust the end time to be one second before the next hour to match the requirement (HH:59:59)
    windowEndDateTime.setSeconds(-1);

    // all users who are verified, check their verified_at
    // all users who are not verified, check their created_at
    logger.info(`User fetch Query: `);
    return this.user.findAll({
      where: {
        [Op.or]: [
          {
            status: UserStatusType.Active,
            [Op.and]: [
              Sequelize.where(
                Sequelize.fn('TIME', Sequelize.col('verified_at')),
                '>=',
                windowStartDateTime.toTimeString().slice(0, 8)
              ),
              Sequelize.where(
                Sequelize.fn('TIME', Sequelize.col('verified_at')),
                '<=',
                windowEndDateTime.toTimeString().slice(0, 8)
              ),
            ],
          },
          {
            status: {
              [Op.in]: [
                UserStatusType.ActiveWithLimitedAccess,
                UserStatusType.InActive,
              ],
            },
            [Op.and]: [
              Sequelize.where(
                Sequelize.fn('TIME', Sequelize.col('created_at')),
                '>=',
                windowStartDateTime.toTimeString().slice(0, 8)
              ),
              Sequelize.where(
                Sequelize.fn('TIME', Sequelize.col('created_at')),
                '<=',
                windowEndDateTime.toTimeString().slice(0, 8)
              ),
            ],
          },
        ],
      },
      logging: logger.info,
    });
  }

  async sendSummerUpdate(user) {
    const templateID = Notification.SummerUpdate;
    const emailTemplateInfo = {
      data: { firstName: user.first_name },
      templateID,
      groupID: undefined,
      previewText: '',
    };
    const from = {
      emailId: 'arnold@mystoriesmatter.com',
      senderId: 'Arnie Papp',
    };
    await this.emailService.sendMailWithDynamicTemplate(
      null,
      user.primary_email,
      '', // instead of this subject line, sendgrid template subject line is in use.
      emailTemplateInfo,
      from
    );
  }

  async updateSummerUpdateFlagAsSent(user) {
    const [numberOfAffectedRows] = await this.user.update(
      {
        is_summer_update_sent: true,
      },
      {
        where: {
          cognito_uid: user.cognito_uid,
        },
      }
    );
    return numberOfAffectedRows;
  }

  async execute() {
    try {
      let users = await this.fetchUsers();
      logger.info(`Records fetched from DB : ${users.length}`);
      users = users.filter(
        (user) =>
          user.config.emailPreferences &&
          user.config.emailPreferences.generalUpdates === true &&
          user.is_summer_update_sent === false
      );

      logger.info(
        `Total number of users to recieve summer update this cycle: ${users.length}`
      );
      let succesfulSends = 0;
      for (const user of users) {
        try {
          await this.sendSummerUpdate(user);
          const updatedRows = await this.updateSummerUpdateFlagAsSent(user);
          if (updatedRows > 0) {
            succesfulSends += 1;
            logger.info(`Summer update sent to user ${user.primary_email}`);
          } else {
            logger.info(`Summer update not sent to user ${user.primary_email}`);
          }
        } catch (error) {
          logger.info(
            `Summer update not sent to user ${user.primary_email} due to ${error.message}`
          );
          logger.info(error.stack);
        }
      }
      logger.info(
        `Total number of users to recieve summer update this cycle: ${users.length}`
      );
      logger.info(`Total number of succesful sends: ${succesfulSends}`);
    } catch (error) {
      logger.info(
        `Error occured in Summer update email blast service : ${error.message}`
      );
      logger.info(error.stack);
    }
  }

  static create() {
    const service = new SummerUpdateEmailBlastService(User, new EmailService());
    return service;
  }
};
