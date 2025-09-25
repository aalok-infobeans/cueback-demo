/* eslint-disable no-await-in-loop */
/* eslint-disable no-restricted-syntax */
const moment = require('moment-timezone');
const { User } = require('../../models/usermodels');
const contextLogger = require('../../core/logger');
const WritingReminderBackgroundImagesEnum = require('../../common/enumerations/WritingReminderBackgroundImagesEnum');
const EmailService = require('../email/SendgridEmailByDynamicTemplate');
const Notification = require('../../common/enumerations/Notification');
const { mapUserConfigData } = require('../../core/usersUtils');
const {
  fetchUsersForCurrentUTCDateTimeQuery,
} = require('../../query/rawQuery');

const logger = contextLogger.getContext('', {
  file: 'WritingReminderFlexibleScheduleService.js',
});

const { envData } = require('../../config/config');

const { WRITING_REMINDERS_UNSUBSCRIBE_GROUP_ID } = envData;
module.exports = class WritingReminderFlexibleScheduleService {
  constructor(user, emailService) {
    this.user = user;
    this.emailService = emailService;
  }

  async fetchUsersForCurrentUTCDateTime(currentUTCDateTime) {
    try {
      // using a window to fetch users who are in the range of 5 minutes before and after the current UTC time
      // if the cron job fails to run at exact time, it will still fetch users who are in the range of 5 minutes before and after the current UTC time
      const lowerTimeLimit = currentUTCDateTime.clone().subtract(5, 'minutes');
      const upperTimeLimit = currentUTCDateTime.clone().add(5, 'minutes');

      const lowerTimeLimitString = lowerTimeLimit.format('HH:mm:ss[Z]');
      const upperTimeLimitString = upperTimeLimit.format('HH:mm:ss[Z]');

      const users = await fetchUsersForCurrentUTCDateTimeQuery({
        lowerTimeLimitString,
        upperTimeLimitString,
      });

      const usersWithReminderToday = [];

      for (let i = 0; i < users.length; i += 1) {
        const user = users[i];
        const userTimezone = user.timezone;
        const serverDayInUserTimezone = moment().tz(userTimezone).day();
        const { reminderDays } = JSON.parse(user.config.writingReminder);

        if (reminderDays.includes(serverDayInUserTimezone)) {
          usersWithReminderToday.push(user);
        }
      }

      return usersWithReminderToday;
    } catch (error) {
      logger.error('Error occurred in the fetchUsersForCurrentUTCDateTime ::');
      logger.error(error.stack);
      throw error;
    }
  }

  async sendEmail(userConfigData) {
    const { firstName, email, config } = userConfigData;
    config.writingReminder = JSON.parse(config.writingReminder);
    const { currentBackgroundImageIndex } = config.writingReminder;
    try {
      const emailTemplateInfo = {
        templateID: Notification.FlexibleScheduleWithImage,
        groupID: +WRITING_REMINDERS_UNSUBSCRIBE_GROUP_ID,
        data: {
          backgroundImage:
            WritingReminderBackgroundImagesEnum[currentBackgroundImageIndex],
        },
      };
      await this.emailService.sendMailWithDynamicTemplate(
        firstName,
        email,
        'Writing reminder with Image', // instead of this subject line, sendgrid template subject line is in use.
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

  async updateBackgroundImageIndexInUserConfig(userData) {
    const { config } = userData;
    config.writingReminder = JSON.parse(config.writingReminder);
    const { currentBackgroundImageIndex } = config.writingReminder;

    const nextBackgroundImageIndex =
      currentBackgroundImageIndex === 5 ? 1 : currentBackgroundImageIndex + 1;

    try {
      const updatedConfig = config;

      updatedConfig.writingReminder.currentBackgroundImageIndex =
        nextBackgroundImageIndex;

      // stringify the writingReminder object before updating in the database
      updatedConfig.writingReminder = JSON.stringify(
        updatedConfig.writingReminder
      );

      await this.user.update(
        { config: updatedConfig }, // new config with updated backgroundImageIndex
        { where: { cognito_uid: userData.cognito_uid } }
      );
    } catch (error) {
      this.logger.error('Error occurred in the updateBackgroundImageIndex ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    try {
      // Fetch current UTC date and time in 24 hour format
      const currentUTCDateTime = moment.utc();

      // Fetch users who should receive reminders at the current UTC date and time
      const userResponseData = await this.fetchUsersForCurrentUTCDateTime(
        currentUTCDateTime
      );

      logger.info(
        `Number of users to whom writing reminder mail will be attempted to sent :: ${userResponseData.length}`
      );

      if (userResponseData && userResponseData.length > 0) {
        for (const userData of userResponseData) {
          try {
            const userConfigData = mapUserConfigData(userData);
            const mailSentSuccess = await this.sendEmail(userConfigData);
            if (mailSentSuccess) {
              await this.updateBackgroundImageIndexInUserConfig(userData);
            }
            logger.info(
              `Writing reminder mail sent to user id: ${userData.cognito_uid}`
            );
          } catch (error) {
            logger.error(
              `Error occurred in sending writing reminder mail to user id: ${userData.cognito_uid}`
            );
            logger.error(error.stack);
            // not throwing error here as we don't want to stop the execution of the cron job
            // in case of error in sending mail to one user
          }
        }
      }
    } catch (error) {
      logger.error(' Error occurred in the WritingReminderService ::');
      logger.error(error.stack);
      throw error;
    }
  }

  static create() {
    const service = new WritingReminderFlexibleScheduleService(
      User,
      new EmailService()
    );
    return service;
  }
};
