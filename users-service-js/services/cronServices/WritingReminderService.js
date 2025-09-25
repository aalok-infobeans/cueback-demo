const { Op, Sequelize } = require('sequelize');
const { User } = require('../../models');
const contextLogger = require('../../core/logger');
const EmailTemplateEnum = require('../../common/enumerations/EmailTemplateEnum');
const EmailService = require('../email/SendgridEmailByDynamicTemplate');
const WritingReminderType = require('../../common/enumerations/WritingReminderType');
const Notification = require('../../common/enumerations/Notification');
const { mapUserConfigData } = require('../../core/usersUtils');

const logger = contextLogger.getContext('', {
  file: 'WritingReminderService.js',
});

const { envData } = require('../../config/config');

const { WRITING_REMINDERS_UNSUBSCRIBE_GROUP_ID } = envData;
module.exports = class WritingReminderService {
  constructor(user, emailService) {
    this.user = user;
    this.emailService = emailService;
  }

  async fetchUserWithNotificationFrequency(frequency) {
    try {
      const response = await this.user.findAll({
        where: {
          [Op.and]: [
            Sequelize.literal(
              `JSON_EXTRACT(JSON_UNQUOTE(JSON_EXTRACT(config, '$.writingReminder')), '$.frequency') = ${frequency}`
            ),
          ],
        },
        attributes: [
          'id',
          'first_name',
          'last_name',
          'primary_email',
          'config',
        ],
      });
      return response;
    } catch (error) {
      logger.error(
        'Error occurred in the fetchUserWithNotificationFrequency ::'
      );
      logger.error(error.stack);
      throw error;
    }
  }

  async sendEmail(emailTemplate, templateID, groupID, name, primaryEmail) {
    try {
      const emailTemplateInfo = {
        template: emailTemplate,
        firstName: name,
        email: primaryEmail,
        templateID,
        groupID,
      };
      await this.emailService.sendMailWithDynamicTemplate(
        name,
        primaryEmail,
        'Writing reminder notification settings email', // instead of this subject line, sendgrid template subject line is in use.
        emailTemplateInfo
      );
      return true;
    } catch (error) {
      logger.error(
        'Error occurred in the sendEmail of WritingReminderService ::'
      );
      logger.error(error.stack);
      throw error;
    }
  }

  async execute(frequency) {
    try {
      let userResponseData;
      let emailTemplate;
      let templateID;
      let groupID;
      switch (frequency) {
        case WritingReminderType.OnceAWeek:
          userResponseData = await this.fetchUserWithNotificationFrequency(
            WritingReminderType.OnceAWeek
          );
          if (userResponseData && userResponseData.length > 0) {
            userResponseData.map(async (userData) => {
              const userConfigData = mapUserConfigData(userData);
              const { firstName, lastName, email } = userConfigData;
              emailTemplate = EmailTemplateEnum.WritingReminderWeekly;
              templateID = Notification.FixedScheduleWithImage;
              groupID = +WRITING_REMINDERS_UNSUBSCRIBE_GROUP_ID;
              await this.sendEmail(
                emailTemplate,
                templateID,
                groupID,
                firstName,
                email
              );
            });
          }
          break;
        case WritingReminderType.BiWeekly:
          userResponseData = await this.fetchUserWithNotificationFrequency(
            WritingReminderType.BiWeekly
          );
          if (userResponseData && userResponseData.length > 0) {
            userResponseData.map(async (userData) => {
              const userConfigData = mapUserConfigData(userData);
              const { firstName, lastName, email } = userConfigData;
              emailTemplate = EmailTemplateEnum.WritingReminderBiWeekly;
              templateID = Notification.FixedScheduleWithImage;
              groupID = +WRITING_REMINDERS_UNSUBSCRIBE_GROUP_ID;
              await this.sendEmail(
                emailTemplate,
                templateID,
                groupID,
                firstName,
                email
              );
            });
          }
          break;
        case WritingReminderType.FourTimesAWeek:
          userResponseData = await this.fetchUserWithNotificationFrequency(
            WritingReminderType.FourTimesAWeek
          );
          if (userResponseData && userResponseData.length > 0) {
            userResponseData.map(async (userData) => {
              const userConfigData = mapUserConfigData(userData);
              const { firstName, lastName, email } = userConfigData;
              emailTemplate = EmailTemplateEnum.WritingReminderFourTimesAWeek;
              templateID = Notification.FixedScheduleWithImage;
              groupID = +WRITING_REMINDERS_UNSUBSCRIBE_GROUP_ID;
              await this.sendEmail(
                emailTemplate,
                templateID,
                groupID,
                firstName,
                email
              );
            });
          }
          break;
        case WritingReminderType.Daily:
          userResponseData = await this.fetchUserWithNotificationFrequency(
            WritingReminderType.Daily
          );
          if (userResponseData && userResponseData.length > 0) {
            userResponseData.map(async (userData) => {
              const userConfigData = mapUserConfigData(userData);
              const { firstName, lastName, email } = userConfigData;
              const fullName = firstName + lastName;
              emailTemplate = EmailTemplateEnum.WritingReminderDaily;
              templateID = Notification.FixedScheduleWithImage;
              groupID = +WRITING_REMINDERS_UNSUBSCRIBE_GROUP_ID;
              await this.sendEmail(
                emailTemplate,
                templateID,
                groupID,
                firstName,
                email
              );
            });
          }
          break;
        default:
      }
    } catch (error) {
      logger.error(' Error occurred in the WritingReminderService ::');
      logger.error(error.stack);
      throw error;
    }
  }

  static create() {
    const service = new WritingReminderService(User, new EmailService());
    return service;
  }
};
