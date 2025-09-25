/* eslint-disable no-await-in-loop */
/* eslint-disable no-restricted-syntax */
const { Op } = require('sequelize');
const moment = require('moment');
const { User } = require('../../models');
const { envData } = require('../../config/config');
const EmailService = require('../email/SendGridEmail');

const { WEBAPP_BASE_URL } = envData;
const contextLogger = require('../../core/logger');
const EmailTemplateEnum = require('../../common/enumerations/EmailTemplateEnum');

const logger = contextLogger.getContext('', {
  file: 'ResendAccountActivationMailService.js',
});

module.exports = class ResendAccountActivationMailService {
  constructor(user, emailService) {
    this.user = user;
    this.emailService = emailService;
  }

  async getInactiveUsers() {
    const oneDayAgo = new Date();
    oneDayAgo.setHours(oneDayAgo.getHours() - 24);

    const oneDayAndFiveMinutesAgo = new Date();
    oneDayAndFiveMinutesAgo.setHours(
      oneDayAndFiveMinutesAgo.getHours() - 24,
      oneDayAndFiveMinutesAgo.getMinutes() - 5
    );

    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

    const oneWeekAndFiveMinutesAgo = new Date();
    oneWeekAndFiveMinutesAgo.setDate(oneWeekAndFiveMinutesAgo.getDate() - 7);
    oneWeekAndFiveMinutesAgo.setMinutes(
      oneWeekAndFiveMinutesAgo.getMinutes() - 5
    );

    const usersIn24HoursRange = await this.user.findAll({
      where: {
        status: 0,
        created_at: {
          [Op.lt]: oneDayAgo,
          [Op.gt]: oneDayAndFiveMinutesAgo,
        },
      },
    });

    const usersInOneWeekRange = await this.user.findAll({
      where: {
        status: 0,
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
            template: EmailTemplateEnum.AccountActivation,
            activationLink: `${WEBAPP_BASE_URL}/auth/verify-account/${encryptedToken}`,
            firstName: null,
            email: user.primary_email,
          };
          await this.emailService.sendMailWithTemplate(
            null,
            user.primary_email,
            'Reminder: Please activate your account',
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
            template: EmailTemplateEnum.AccountActivation,
            activationLink: `${WEBAPP_BASE_URL}/auth/verify-account/${encryptedToken}`,
            firstName: null,
            email: user.primary_email,
          };
          await this.emailService.sendMailWithTemplate(
            null,
            user.primary_email,
            'Last Reminder: Please activate your account',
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
