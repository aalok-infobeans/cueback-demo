/* eslint-disable no-await-in-loop */
const { Op, Sequelize } = require('sequelize');
const { User } = require('../../models');
const contextLogger = require('../../core/logger');
const EmailTemplateEnum = require('../../common/enumerations/EmailTemplateEnum');
const EmailService = require('../email/SendgridEmailByDynamicTemplate');
const WritingReminderType = require('../../common/enumerations/WritingReminderType');
const Notification = require('../../common/enumerations/Notification');
const { mapUserConfigData } = require('../../core/usersUtils');

const logger = contextLogger.getContext('', {
  file: 'WritingReminderStarterEmailService.js',
});

const { envData } = require('../../config/config');

const { WRITING_REMINDERS_UNSUBSCRIBE_GROUP_ID } = envData;
module.exports = class WritingReminderStarterEmailService {
  constructor(user, emailService) {
    this.user = user;
    this.emailService = emailService;
  }

  async fetchUserWhoseStarterEmailNotSent() {
    try {
      const response = await this.user.findAll({
        where: {
          [Op.and]: [
            Sequelize.literal(
              `JSON_EXTRACT(JSON_UNQUOTE(JSON_EXTRACT(config, '$.writingReminder')), '$.starterEmailSent') = false`
            ),
          ],
        },
        attributes: [
          'id',
          'first_name',
          'last_name',
          'primary_email',
          'config',
          'cognito_uid',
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

  getreminderFrequency(config) {
    try {
      const writingReminderObject = JSON.parse(config.writingReminder);
      const reminderFrequency = writingReminderObject.frequency;
      return reminderFrequency;
    } catch (error) {
      logger.error(
        'Error occurred in the checkIfStarterEmail of getreminderFrequency::'
      );
      logger.error(error.stack);
      throw error;
    }
  }

  async updateUserConfig(userID, config) {
    try {
      const writingReminder = JSON.parse(config.writingReminder);
      writingReminder.starterEmailSent = true;
      // eslint-disable-next-line no-param-reassign
      config.writingReminder = JSON.stringify(writingReminder);
      await this.user.update(
        {
          config,
        },
        {
          where: { cognito_uid: userID },
        }
      );
    } catch (error) {
      logger.error(
        'Error occurred in the updateUserConfig of WritingReminderStarterEmailService::'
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
        'Error occurred in the sendEmail of WritingReminderStarterEmailService ::'
      );
      logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    try {
      let emailTemplate;
      let templateID;
      let groupID;
      const userResponseData = await this.fetchUserWhoseStarterEmailNotSent();
      if (userResponseData && userResponseData.length > 0) {
        for (let i = 0; i < userResponseData.length; i += 1) {
          const userConfigData = mapUserConfigData(userResponseData[i]);
          const { firstName, email, config, userID } = userConfigData;
          const reminderFrequency = this.getreminderFrequency(config);
          switch (reminderFrequency) {
            case WritingReminderType.OnceAWeek: {
              emailTemplate = EmailTemplateEnum.WritingReminderStarterWeekly;
              templateID = Notification.StarterWeekly;
              groupID = +WRITING_REMINDERS_UNSUBSCRIBE_GROUP_ID;
              const isEmailSent = await this.sendEmail(
                emailTemplate,
                templateID,
                groupID,
                firstName,
                email
              );
              if (isEmailSent) {
                await this.updateUserConfig(userID, config);
              }
              break;
            }
            case WritingReminderType.BiWeekly: {
              emailTemplate = EmailTemplateEnum.WritingReminderStarterBiWeekly;
              templateID = Notification.StarterBiWeekly;
              groupID = +WRITING_REMINDERS_UNSUBSCRIBE_GROUP_ID;
              const isEmailSent = await this.sendEmail(
                emailTemplate,
                templateID,
                groupID,
                firstName,
                email
              );
              if (isEmailSent) {
                await this.updateUserConfig(userID, config);
              }
              break;
            }

            case WritingReminderType.FourTimesAWeek: {
              emailTemplate =
                EmailTemplateEnum.WritingReminderStarterFourTimesAWeek;
              templateID = Notification.StarterFourTimesAWeekly;
              groupID = +WRITING_REMINDERS_UNSUBSCRIBE_GROUP_ID;
              const isEmailSent = await this.sendEmail(
                emailTemplate,
                templateID,
                groupID,
                firstName,
                email
              );
              if (isEmailSent) {
                await this.updateUserConfig(userID, config);
              }
              break;
            }
            case WritingReminderType.Daily: {
              emailTemplate = EmailTemplateEnum.WritingReminderStarterDaily;
              templateID = Notification.StarterDaily;
              groupID = +WRITING_REMINDERS_UNSUBSCRIBE_GROUP_ID;
              const isEmailSent = await this.sendEmail(
                emailTemplate,
                templateID,
                groupID,
                firstName,
                email
              );
              if (isEmailSent) {
                await this.updateUserConfig(userID, config);
              }
              break;
            }
            default:
          }
        }
      }
    } catch (error) {
      logger.error(
        ' Error occurred in the WritingReminderStarterEmailService ::'
      );
      logger.error(error.stack);
      throw error;
    }
  }

  static create() {
    const service = new WritingReminderStarterEmailService(
      User,
      new EmailService()
    );
    return service;
  }
};
