/* eslint-disable no-await-in-loop */
/* eslint-disable no-restricted-syntax */
const { Op } = require('sequelize');
const { User } = require('../../models/usermodels');
const EmailService = require('../email/SendgridEmailByDynamicTemplate');
const contextLogger = require('../../core/logger');
const UserStatusType = require('../../common/enumerations/UserStatusType');
const Notification = require('../../common/enumerations/Notification');
const { mapUserConfigData } = require('../../core/usersUtils');

const logger = contextLogger.getContext('', {
  file: 'SendFeedbackEmailCronService.js',
});

module.exports = class SendFeedbackEmailCronService {
  constructor(user, emailService) {
    this.user = user;
    this.emailService = emailService;
  }

  async getLoggedInUsers() {
    try {
      const usersList = await this.user.findAll({
        where: {
          status: UserStatusType.Active,
          is_msm_user: true,
          is_feedback_email_sent: false,
          last_active_time: { [Op.gte]: '2024-01-12 00:00:00' },
        },
        raw: true,
        attributes: [
          'id',
          'first_name',
          'last_name',
          'primary_email',
          'cognito_uid',
          'config',
        ],
      });
      return usersList;
    } catch (error) {
      logger.error(' Error occurred in the getLoggedInUsers ::');
      logger.error(error.stack);
      throw error;
    }
  }

  async UpdateUserToEmailSent(userID) {
    try {
      const isUpdate = await this.user.update(
        { is_feedback_email_sent: true },
        {
          where: {
            cognito_uid: userID,
          },
        }
      );
      return isUpdate;
    } catch (error) {
      logger.error(' Error occurred in the UpdateUserToEmailSent ::');
      logger.error(error.stack);
      throw error;
    }
  }

  getDynamicTemplateID(templateVersions) {
    const randomIndex = Math.floor(Math.random() * templateVersions.length);
    return templateVersions[randomIndex];
  }

  async sendEmail(templateID, groupID, firstName, lastName, primaryEmail) {
    try {
      const emailTemplateInfo = {
        data: { firstName, lastName, userEmail: primaryEmail },
        templateID,
        groupID,
        previewText: 'Let us know what you think of the new site!',
      };
      await this.emailService.sendMailWithDynamicTemplate(
        null,
        primaryEmail,
        'What Do You Think of Our Update?', // instead of this subject line, sendgrid template subject line is in use.
        emailTemplateInfo
      );
      return true;
    } catch (error) {
      logger.error('Error occurred in the sendEmail of Feedback Email ::');
      logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    try {
      // get migrated logged in user who not received feedback email
      const userList = await this.getLoggedInUsers();
      const templateVersions = [
        Notification.FeedbackEmailVersionA,
        Notification.FeedbackEmailVersionB,
      ];

      // loop through all  users and send them feedback email
      for (const user of userList) {
        try {
          const userConfigData = mapUserConfigData(user);
          const { firstName, lastName, email } = userConfigData;
          const emailTemplateID = this.getDynamicTemplateID(templateVersions);
          const templateID = emailTemplateID;
          const groupID = undefined;
          await this.sendEmail(templateID, groupID, firstName, lastName, email);
          await this.UpdateUserToEmailSent(user.cognito_uid);
        } catch (error) {
          logger.error(error.stack);
        }
      }
    } catch (error) {
      logger.error(' Error occurred in the execute ::');
      logger.error(error.stack);
      throw error;
    }
  }

  static create() {
    const service = new SendFeedbackEmailCronService(User, new EmailService());
    return service;
  }
};
