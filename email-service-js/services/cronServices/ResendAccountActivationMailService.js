/* eslint-disable no-await-in-loop */
/* eslint-disable no-restricted-syntax */
const { Op } = require('sequelize');
const moment = require('moment');
const { User } = require('../../models/usermodels');
const { envData } = require('../../config/config');
const EmailService = require('../email/SendgridEmailByDynamicTemplate');

const { WEBAPP_BASE_URL } = envData;
const contextLogger = require('../../core/logger');
const Notification = require('../../common/enumerations/Notification');
const UserStatusType = require('../../common/enumerations/UserStatusType');

const logger = contextLogger.getContext('', {
  file: 'ResendAccountActivationMailService.js',
});

module.exports = class ResendAccountActivationMailService {
  constructor(user, emailService) {
    this.user = user;
    this.emailService = emailService;
  }

  async getInactiveUsers() {
    // with the new change we want to shift the sending time of account verfication
    // by created_at + 25 hours and created_at + 74 hours. (1 hour after their acccount creation and 2 hours after their account creation)
    const oneDayAgo = new Date();
    oneDayAgo.setHours(oneDayAgo.getHours() - 25);

    const oneDayAndFiveMinutesAgo = new Date();
    oneDayAndFiveMinutesAgo.setHours(
      oneDayAndFiveMinutesAgo.getHours() - 25,
      oneDayAndFiveMinutesAgo.getMinutes() - 5
    );

    const oneWeekAgo = new Date();
    const oneWeekAndFiveMinutesAgo = new Date();

    // Subtract 7 days
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    oneWeekAndFiveMinutesAgo.setDate(oneWeekAndFiveMinutesAgo.getDate() - 7);

    // Subtract 1 hour
    oneWeekAgo.setHours(oneWeekAgo.getHours() - 2);
    oneWeekAndFiveMinutesAgo.setHours(oneWeekAndFiveMinutesAgo.getHours() - 2);

    // Adjust the minutes for oneWeekAndFiveMinutesAgo
    oneWeekAndFiveMinutesAgo.setMinutes(
      oneWeekAndFiveMinutesAgo.getMinutes() - 5
    );

    const usersIn24HoursRange = await this.user.findAll({
      where: {
        status: {
          [Op.in]: [
            UserStatusType.InActive,
            UserStatusType.ActiveWithLimitedAccess,
          ],
        },
        created_at: {
          [Op.lt]: oneDayAgo,
          [Op.gt]: oneDayAndFiveMinutesAgo,
        },
      },
    });

    const usersInOneWeekRange = await this.user.findAll({
      where: {
        status: {
          [Op.in]: [
            UserStatusType.InActive,
            UserStatusType.ActiveWithLimitedAccess,
          ],
        },
        created_at: {
          [Op.lt]: oneWeekAgo,
          [Op.gt]: oneWeekAndFiveMinutesAgo,
        },
      },
    });

    return {
      usersIn24HoursRange,
      usersInOneWeekRange,
    };
  }

  async execute() {
    try {
      // get all inactive users and with created_at timestamp more than 24 hours
      const { usersIn24HoursRange, usersInOneWeekRange } =
        await this.getInactiveUsers();

      logger.info(
        `Number of users in 24-hour range: ${usersIn24HoursRange.length}`
      );
      logger.info(
        `Number of users in one-week range: ${usersInOneWeekRange.length}`
      );

      let emailsSent24Hours = 0;
      let emailsSentOneWeek = 0;
      // loop through all inactive users and send them activation email
      for (const user of usersIn24HoursRange) {
        try {
          const linkExpirationTime = moment(Date.now()).add({ days: 1 }).unix();
          const encryptedToken = btoa(
            `${user.cognito_uid}:${linkExpirationTime}`
          );
          const emailTemplateInfo = {
            templateID: Notification.AccountActivationReminder24Hours,
            data: {
              activationLink: `${WEBAPP_BASE_URL}/auth/verify-account/${encryptedToken}`,
              firstName: user.first_name,
            },
          };
          await this.emailService.sendMailWithDynamicTemplate(
            null,
            user.primary_email,
            '', // template's subject line will be used
            emailTemplateInfo
          );
          emailsSent24Hours += 1;
          logger.info(
            `Email sent to user (24-hour range): ${user.primary_email}`
          );
        } catch (error) {
          logger.error(
            `Error sending email to user (24-hour range): ${user.primary_email}`
          );
          logger.error(error.stack);
        }
      }

      for (const user of usersInOneWeekRange) {
        try {
          const linkExpirationTime = moment(Date.now()).add({ days: 1 }).unix();
          const encryptedToken = btoa(
            `${user.cognito_uid}:${linkExpirationTime}`
          );
          const emailTemplateInfo = {
            templateID: Notification.AccountActivationReminder1Week,
            data: {
              activationLink: `${WEBAPP_BASE_URL}/auth/verify-account/${encryptedToken}`,
              firstName: user.first_name,
            },
          };
          await this.emailService.sendMailWithDynamicTemplate(
            null,
            user.primary_email,
            '', // template's subject line will be used
            emailTemplateInfo
          );
          emailsSentOneWeek += 1;
          logger.info(
            `Email sent to user (one-week range): ${user.primary_email}`
          );
        } catch (error) {
          logger.error(
            `Error sending email to user (one-week range): ${user.primary_email}`
          );
          logger.error(error.stack);
        }
      }
      logger.info(
        `Total emails sent for 24-hour range users: ${emailsSent24Hours}`
      );
      logger.info(
        `Total emails sent for one-week range users: ${emailsSentOneWeek}`
      );
    } catch (error) {
      logger.error(
        ' Error occurred in the VerificationEmailReminderService ::'
      );
      logger.error(error.stack);
      throw error;
    }
  }

  static create() {
    const service = new ResendAccountActivationMailService(
      User,
      new EmailService()
    );
    return service;
  }
};
