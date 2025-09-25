/* eslint-disable no-await-in-loop */
/* eslint-disable no-restricted-syntax */
const { User } = require('../../models/usermodels');
const { Memory } = require('../../models/memorymodels');
const EmailService = require('../email/SendgridEmailByDynamicTemplate');
const contextLogger = require('../../core/logger');
const {
  getNonMigratedUsersCreated24HoursAgo,
  getFirstMemoryWithinTheTimeWindow,
  getMemoryCreatedWithinLastFiveMinutes,
  getNonMigratedUsersCreated72HoursAgoWithNoMemoriesYet,
} = require('../../query/rawQuery');
const { envData } = require('../../config/config');
const Notification = require('../../common/enumerations/Notification');
const {
  extractParagraph,
  getImageUrlsFromMemoryContent,
} = require('../../core/memoryUtils');

const { SURVEY_UNSUBSCRIBE_GROUP } = envData;

const logger = contextLogger.getContext('', {
  file: 'NewUserSurveyEmailCronService.js',
});

module.exports = class NewUserSurveyEmailCronService {
  constructor(user, emailService, memory) {
    this.user = user;
    this.emailService = emailService;
    this.memory = memory;
  }

  // async makeEntryInUserEmailHistoryTable()

  async sendNoMemoryEmail(user) {
    try {
      const { firstName, primaryEmail } = user;
      const emailTemplateInfo = {
        data: { firstName },
        templateID: Notification.NewUserSurveyNoMemory,
        groupID: +SURVEY_UNSUBSCRIBE_GROUP,
        previewText: '',
      };

      await this.emailService.sendMailWithDynamicTemplate(
        null,
        primaryEmail,
        '',
        emailTemplateInfo
      );
      return true;
    } catch (error) {
      logger.error(
        `Error occurred in sending no memory mail after 24 hours :: `
      );
      logger.error(error.message);
      throw error;
    }
  }

  async sendNoMemory72HoursEmail(user) {
    try {
      const { firstName, primaryEmail } = user;
      const emailTemplateInfo = {
        data: { firstName },
        templateID: Notification.NewUserSurveyNoMemory72Hrs,
        groupID: +SURVEY_UNSUBSCRIBE_GROUP,
        previewText: '',
      };

      await this.emailService.sendMailWithDynamicTemplate(
        null,
        primaryEmail,
        '',
        emailTemplateInfo
      );
      return true;
    } catch (error) {
      logger.error(
        `Error occurred in sending no memory mail after 72 hours :: `
      );
      logger.error(error.message);
      throw error;
    }
  }

  async sendFirstMemoryEmail(user, memory) {
    try {
      const { content, title } = memory;
      const { primaryEmail } = user;
      const memoryPreview = extractParagraph(content);
      const memoryImages = getImageUrlsFromMemoryContent(JSON.parse(content));

      const emailTemplateInfo = {
        data: {
          memoryImage: memoryImages ? memoryImages[0] : '',
          memoryTitle: title,
          memoryPreview,
        },
        templateID: Notification.NewUserSurveyWithMemory,
        groupID: +SURVEY_UNSUBSCRIBE_GROUP,
        previewText: '',
      };

      await this.emailService.sendMailWithDynamicTemplate(
        null,
        primaryEmail,
        '',
        emailTemplateInfo
      );

      return true;
    } catch (error) {
      logger.error(`Error occurred in sending first memory mail :: `);
      logger.error(error.message);
      throw error;
    }
  }

  async updateEmailFlagInDb(user, flag) {
    const updateData = {};
    updateData[flag] = true;

    const result = await this.user.update(updateData, {
      where: { cognito_uid: user.cognitoUid },
    });

    return result;
  }

  async handle24HourMarkUsers() {
    const twentyFourHoursAgo = new Date(new Date() - 24 * 60 * 60 * 1000);
    const twentyFourHoursAndFiveMinutesAgo = new Date(
      new Date() - 24 * 60 * 60 * 1000 - 5 * 60 * 1000
    );

    const users = await getNonMigratedUsersCreated24HoursAgo(
      twentyFourHoursAgo,
      twentyFourHoursAndFiveMinutesAgo
    );
    logger.info(`Total ${users.length} users were created 24 hours ago`);
    for (const user of users) {
      // Check for the user's first memory within the first 24 hours
      const memories = await getFirstMemoryWithinTheTimeWindow(
        user.createdAt,
        new Date(),
        user.cognitoUid
      );

      if (memories.length === 0) {
        logger.info(
          `No memories created by user: ${user.primaryEmail} in first 24 hours`
        );
        await this.sendNoMemoryEmail(user);
        logger.info(
          `Sending 'No memories survey' to user: ${user.primaryEmail}`
        );
        this.updateEmailFlagInDb(user, 'is_24hr_no_memory_survey_sent');
      } else {
        logger.info(
          `A memory has been created by the user: ${user.primaryEmail} in first 24 hours`
        );
        await this.sendFirstMemoryEmail(user, memories[0]);
        logger.info(`Sending 'Memories survey' to user: ${user.primaryEmail}`);
        // update both flags
        await this.updateEmailFlagInDb(user, 'is_24hr_no_memory_survey_sent');
        await this.updateEmailFlagInDb(user, 'is_first_memory_survey_sent');
      }
    }
  }

  async handle5MinRecentFirstMemories() {
    const fiveMinutesAgo = new Date(new Date() - 5 * 60 * 1000);
    const memoriesCreatedFiveMinutesAgo =
      await getMemoryCreatedWithinLastFiveMinutes(fiveMinutesAgo);

    logger.info(
      `Total ${memoriesCreatedFiveMinutesAgo.length} memories were created in the last 5 mins`
    );

    for (const memory of memoriesCreatedFiveMinutesAgo) {
      const { cognitoUid } = memory;
      const userData = await this.user.findOne({
        where: { cognito_uid: cognitoUid, is_msm_user: false },
        raw: true,
        attributes: [
          ['cognito_uid', 'cognitoUid'],
          ['primary_email', 'primaryEmail'],
          ['first_name', 'firstName'],
          ['last_name', 'lastName'],
        ],
      });
      if (userData) {
        await this.sendFirstMemoryEmail(userData, memory);
        await this.updateEmailFlagInDb(userData, 'is_first_memory_survey_sent');
      }
    }
  }

  // the users who have logged in 72 hours before and have not created a memory yet.
  async handle72HourMarkUsers() {
    const seventyTwoHoursAgo = new Date(new Date() - 72 * 60 * 60 * 1000);
    const seventyTwoHoursAndFiveMinutesAgo = new Date(
      new Date() - 72 * 60 * 60 * 1000 - 5 * 60 * 1000
    );

    const users = await getNonMigratedUsersCreated72HoursAgoWithNoMemoriesYet(
      seventyTwoHoursAndFiveMinutesAgo,
      seventyTwoHoursAgo
    );
    let emailSentCounter = 0;
    for (const user of users) {
      logger.info(`Sending 72 hr no memory mail to ${user.primaryEmail}`);
      try {
        await this.sendNoMemory72HoursEmail(user);
        await this.updateEmailFlagInDb(user, 'is_72hr_no_memory_survey_sent');
        emailSentCounter += 1;
      } catch (error) {
        logger.info(
          `Error occured in sending 72 hr no memory mail to ${user.primaryEmail} because :: ${error.message}`
        );
        logger.info(error.stack);
      }
    }
    logger.info(
      `Total ${users.length} users have created their account 72 hours ago but have not created a memory yet`
    );
    logger.info(
      `Sent ${emailSentCounter} 72 hour no memory mails for this cron run`
    );
  }

  async execute() {
    try {
      await this.handle24HourMarkUsers();
      await this.handle72HourMarkUsers();
      await this.handle5MinRecentFirstMemories();
    } catch (error) {
      logger.error(`Error occured in execute:: NewUserSurveyEmailCronService`);
      logger.error(error.message);
    }
  }

  static create() {
    const service = new NewUserSurveyEmailCronService(
      User,
      new EmailService(),
      Memory
    );

    return service;
  }
};
