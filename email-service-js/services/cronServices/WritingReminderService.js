const { Op, literal, Sequelize } = require('sequelize');
const { User } = require('../../models/usermodels');
const { Prompt } = require('../../models/promptsmodels');
const contextLogger = require('../../core/logger');
const EmailTemplateEnum = require('../../common/enumerations/EmailTemplateEnum');
const EmailService = require('../email/SendgridEmailByDynamicTemplate');
const WritingReminderType = require('../../common/enumerations/WritingReminderType');
const Notification = require('../../common/enumerations/Notification');
const { mapUserConfigData } = require('../../core/usersUtils');
const AppType = require('../../common/enumerations/AppType');
const Platform = require('../../common/enumerations/PlatformType');

const logger = contextLogger.getContext('', {
  file: 'WritingReminderService.js',
});

const { envData } = require('../../config/config');
const { callPromptService } = require('../../core/serviceCallUtils');
const { encodeSequenceIDToHashID } = require('../../core/hashidUtils');
const UserStatusType = require('../../common/enumerations/UserStatusType');

const hardCodedPromptIds = [
  2, 5, 10, 15, 17, 18, 22, 23, 24, 29, 31, 35, 41, 45, 46, 49, 55, 57, 58, 61,
  69, 71, 79, 84, 85, 89, 94, 95, 104, 124, 137, 138, 142, 148, 155, 168, 169,
  177, 209, 213, 224, 227, 294, 338, 362, 379, 898, 990, 991, 996,
];

const {
  WRITING_REMINDERS_UNSUBSCRIBE_GROUP_ID,
  PROMPT_RECOMMENDATION_COUNT,
  WEBAPP_BASE_URL,
  INTERNAL_CALL_USERNAME,
  INTERNAL_CALL_PASSWORD,
} = envData;
module.exports = class WritingReminderService {
  constructor(user, prompt, emailService) {
    this.user = user;
    this.prompt = prompt;
    this.emailService = emailService;
  }

  mapPromptResponseData(prompts) {
    const promptsObject = prompts.map((item) => ({
      promptID: encodeSequenceIDToHashID(item.id),
      promptQuestion: item.prompt_question,
      image: item.image,
      url: `${WEBAPP_BASE_URL}/memories/create?prompt=${encodeSequenceIDToHashID(
        item.id
      )}`,
    }));
    return promptsObject;
  }

  async getRecommendedPrompt(count = 1) {
    const options = {
      order: literal('RAND()'),
      limit: count,
      where: {
        id: {
          [Op.in]: hardCodedPromptIds,
        },
      },
      raw: true,
    };
    const promptResponse = await this.prompt.findAll(options);
    const [promptsObject] = this.mapPromptResponseData(promptResponse);
    return promptsObject;
  }

  async fetchUserWithNotificationFrequency(frequency) {
    try {
      const response = await this.user.findAll({
        where: {
          [Op.and]: [
            Sequelize.literal(
              `JSON_EXTRACT(JSON_UNQUOTE(JSON_EXTRACT(config, '$.writingReminder')), '$.frequency') = ${frequency}`
            ),
            {
              status: UserStatusType.Active,
            },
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

  async sendEmail(
    emailTemplate,
    templateID,
    groupID,
    name,
    primaryEmail,
    promptsObject
  ) {
    try {
      const emailTemplateInfo = {
        template: emailTemplate,
        firstName: name,
        email: primaryEmail,
        templateID,
        groupID,
        data: promptsObject,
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
          logger.info(
            `Writing Reminder Frequency - Once a week - Started Processing`
          );
          userResponseData = await this.fetchUserWithNotificationFrequency(
            WritingReminderType.OnceAWeek
          );
          logger.info(
            `Total users with once a week frequency - ${userResponseData.length}`
          );
          if (userResponseData && userResponseData.length > 0) {
            userResponseData.map(async (userData) => {
              const userConfigData = mapUserConfigData(userData);
              const { firstName, lastName, email, id, userID } = userConfigData;
              const promptsObject = await this.getRecommendedPrompt();
              emailTemplate = EmailTemplateEnum.WritingReminderWeekly;
              templateID = Notification.FixedScheduleWithImage;
              groupID = +WRITING_REMINDERS_UNSUBSCRIBE_GROUP_ID;
              logger.info(
                `Sending writing reminder to ${email} with user ID : ${userID}`
              );
              // await this.sendEmail(
              //   emailTemplate,
              //   templateID,
              //   groupID,
              //   firstName,
              //   email,
              //   promptsObject
              // );
            });
          }
          logger.info(
            `Writing Reminder Frequency - Once a week - Processing finished`
          );
          break;
        case WritingReminderType.BiWeekly:
          logger.info(
            `Writing Reminder Frequency - twice a week - Started Processing`
          );
          userResponseData = await this.fetchUserWithNotificationFrequency(
            WritingReminderType.BiWeekly
          );
          logger.info(
            `Total users with twice a week frequency - ${userResponseData.length}`
          );
          if (userResponseData && userResponseData.length > 0) {
            userResponseData.map(async (userData) => {
              const userConfigData = mapUserConfigData(userData);
              const { firstName, lastName, email, id, userID } = userConfigData;
              const promptsObject = await this.getRecommendedPrompt();
              emailTemplate = EmailTemplateEnum.WritingReminderBiWeekly;
              templateID = Notification.FixedScheduleWithImage;
              groupID = +WRITING_REMINDERS_UNSUBSCRIBE_GROUP_ID;
              logger.info(
                `Sending writing reminder to ${email} with user ID : ${userID}`
              );
              await this.sendEmail(
                emailTemplate,
                templateID,
                groupID,
                firstName,
                email,
                promptsObject
              );
            });
          }
          logger.info(
            `Writing Reminder Frequency - twice a week - Processing Finished`
          );
          break;
        case WritingReminderType.FourTimesAWeek:
          logger.info(
            `Writing Reminder Frequency - Four times a week - Started Processing`
          );
          userResponseData = await this.fetchUserWithNotificationFrequency(
            WritingReminderType.FourTimesAWeek
          );
          logger.info(
            `Total users with four times a week - ${userResponseData.length}`
          );
          if (userResponseData && userResponseData.length > 0) {
            userResponseData.map(async (userData) => {
              const userConfigData = mapUserConfigData(userData);
              const { firstName, lastName, email, id, userID } = userConfigData;
              const promptsObject = await this.getRecommendedPrompt();
              emailTemplate = EmailTemplateEnum.WritingReminderFourTimesAWeek;
              templateID = Notification.FixedScheduleWithImage;
              groupID = +WRITING_REMINDERS_UNSUBSCRIBE_GROUP_ID;
              logger.info(
                `Sending writing reminder to ${email} with user ID : ${userID}`
              );
              await this.sendEmail(
                emailTemplate,
                templateID,
                groupID,
                firstName,
                email,
                promptsObject
              );
            });
          }
          logger.info(
            `Writing Reminder Frequency - Four times a week - Processing finished`
          );
          break;
        case WritingReminderType.Daily:
          logger.info(
            `Writing Reminder Frequency - Daily - Started Processing`
          );
          userResponseData = await this.fetchUserWithNotificationFrequency(
            WritingReminderType.Daily
          );
          logger.info(
            `Total users with daily frequency - ${userResponseData.length}`
          );
          if (userResponseData && userResponseData.length > 0) {
            userResponseData.map(async (userData) => {
              const userConfigData = mapUserConfigData(userData);
              const { firstName, lastName, email, id, userID } = userConfigData;
              const promptsObject = await this.getRecommendedPrompt();
              const fullName = firstName + lastName;
              emailTemplate = EmailTemplateEnum.WritingReminderDaily;
              templateID = Notification.FixedScheduleWithImage;
              groupID = +WRITING_REMINDERS_UNSUBSCRIBE_GROUP_ID;
              logger.info(
                `Sending writing reminder to ${email} with user ID : ${userID}`
              );
              await this.sendEmail(
                emailTemplate,
                templateID,
                groupID,
                firstName,
                email,
                promptsObject
              );
            });
          }
          logger.info(
            `Writing Reminder Frequency - Daily - Processing finished`
          );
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
    const service = new WritingReminderService(
      User,
      Prompt,
      new EmailService()
    );
    return service;
  }
};
