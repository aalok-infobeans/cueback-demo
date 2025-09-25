/* eslint-disable no-param-reassign */
/* eslint-disable no-restricted-syntax */
/* eslint-disable no-await-in-loop */
const { Op } = require('sequelize');
const sequelize = require('sequelize');
const { User, SentEmailHistory } = require('../../models/usermodels');
const EmailTemplate = require('../../common/enumerations/Notification');
const { Memory } = require('../../models/memorymodels');
const { Notification } = require('../../models/notificationmodels');
const contextLogger = require('../../core/logger');
const EmailService = require('../email/SendgridEmailByDynamicTemplate');
const WritingReminderType = require('../../common/enumerations/WritingReminderType');
const EmailFactory = require('../mailComponents/emailFactory');
const EmailPartType = require('../../common/enumerations/EmailPartType');
const { generateUnsubscribeToken } = require('../../core/jwtUtils');
const { envData } = require('../../config/config');

const { WEBAPP_BASE_URL } = envData;

const logger = contextLogger.getContext('', {
  file: 'DailyMailService',
});

module.exports = class DailyMailService {
  constructor(user, sentEmailHistory, memory, notification, emailService) {
    this.user = user;
    this.sentEmailHistory = sentEmailHistory;
    this.memory = memory;
    this.notification = notification;
    this.emailService = emailService;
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

    return this.user.findAll({
      where: {
        status: 1, // only the verified users
        [Op.and]: [
          sequelize.where(
            sequelize.fn('TIME', sequelize.col('verified_at')),
            '>=',
            windowStartDateTime.toTimeString().slice(0, 8)
          ),
          sequelize.where(
            sequelize.fn('TIME', sequelize.col('verified_at')),
            '<=',
            windowEndDateTime.toTimeString().slice(0, 8)
          ),
        ],
      },
      logging: true,
    });
  }

  async fetchMemoriesForUser(cognitoUid) {
    return this.memory.findAll({
      where: { owner_id: cognitoUid },
      order: [['published_at', 'DESC']],
      limit: 3,
    });
  }

  async fetchNotificationsForUser(cognitoUid) {
    try {
      const notifications = await this.notification.findAll({
        where: {
          to_user_id: cognitoUid,
          flag_id: [1, 2, 3],
          notification_type_id: [5, 7, 8, 9],
        },
        attributes: [
          'id',
          'notification_type_id',
          'flag_id',
          'from_user_id',
          'created_at',
          'memory_id',
          'comment_id',
          'reply_id',
          'reaction_id',
        ],
        order: [['created_at', 'DESC']],
      });

      if (notifications.length === 0) return [];

      // Construct detailed notifications
      const detailedNotifications = notifications.map((notif) => ({
        id: notif.id,
        notification_type_id: notif.notification_type_id,
        flag_id: notif.flag_id,
        created_at: notif.created_at,
        from_user_id: notif.from_user_id,
        on_memory_id: notif.memory_id,
        comment_id: notif.comment_id,
        reply_id: notif.reply_id,
        reaction_id: notif.reaction_id,
      }));

      return detailedNotifications;
    } catch (error) {
      logger.error('Error fetching notifications for user:', error);
      throw error;
    }
  }

  calculateAccountAge(verifiedAt) {
    const verifiedAtDate = new Date(verifiedAt);
    const currentDate = new Date();

    // Adjust verifiedAt to the closest hour mark using ceiling | if verified at was 13.30, the updated verified timestamp to calculate age would be 14.00
    if (
      verifiedAtDate.getMinutes() > 0 ||
      verifiedAtDate.getSeconds() > 0 ||
      verifiedAtDate.getMilliseconds() > 0
    ) {
      verifiedAtDate.setHours(verifiedAtDate.getHours() + 1, 0, 0, 0);
    }

    // Adjust currentDate to the closest hour mark using floor | if currentDate was 13.30, the updated current date would be 13.00
    currentDate.setMinutes(0, 0, 0);

    // these two adjustments should give the account age always in a multiple of 24.
    const differenceInMilliseconds = currentDate - verifiedAtDate;
    const hours = differenceInMilliseconds / (1000 * 60 * 60);
    return Math.floor(hours);
  }

  /**
   * Helper function to calculate reminder days based on signup day and given frequency.
   * This function dynamically generates the reminder days using offsets calculated
   * from the signup day and the specified frequency.
   *
   * @param {number} signUpDay - The day of the week the user signed up (0 for Sunday, 1 for Monday, ..., 6 for Saturday).
   * @param {number} frequency - The number of reminders per week.
   * @param {number} totalDays - The total number of days in a week (7).
   * @returns {number[]} An array of days (0-6) representing the reminder days.
   *
   * Example:
   * If a user signed up on Monday (signUpDay = 1) and the frequency is 4 times a week:
   * The step size will be Math.floor(7 / 4) = 1.
   * The offsets will be calculated as [0, 1, 2, 3] (i.e., [0*1, 1*1, 2*1, 3*1] % 7).
   * The reminder days will then be [1, 2, 3, 4] (i.e., [1+0, 1+1, 1+2, 1+3] % 7).
   */
  generateReminderDays(signUpDay, frequency, totalDays) {
    const offsets = [];
    // Calculate the step size to distribute reminders evenly
    const step = Math.floor(totalDays / frequency);

    // Generate offsets based on the step size
    for (let i = 0; i < frequency; i += 1) {
      offsets.push((i * step) % totalDays);
    }

    // Map offsets to actual days of the week based on the signup day
    return offsets.map((offset) => (signUpDay + offset) % 7);
  }

  // function to calculate whether to send the reminder (once every month)
  isReminderDue(verifiedDate) {
    const verified = new Date(verifiedDate);
    const today = new Date();

    const verifiedDay = verified.getDate();
    const todayDay = today.getDate();

    // Calculate the last day of the current month
    const lastDayOfCurrentMonth = new Date(
      today.getFullYear(),
      today.getMonth() + 1,
      0
    ).getDate();

    // If the verified day is 31 and the current month has fewer than 31 days, send the reminder on the last day of the month
    if (verifiedDay === 31 && lastDayOfCurrentMonth < 31) {
      return todayDay === lastDayOfCurrentMonth;
    }
    // Otherwise, send on the same day of the month
    return todayDay === verifiedDay;
  }

  isWritingReminderDay(writingReminderConfig, verifiedAt) {
    const { frequency, startDate } = writingReminderConfig;
    const today = new Date();
    const dayOfWeek = today.getDay(); // Sunday = 0, Monday = 1, ..., Saturday = 6

    // Parse the signup date to determine the day of the week the user signed up
    const startedAtDate = new Date(startDate);
    const signUpDay = startedAtDate.getDay();

    let reminderDays = [];

    const totalDaysInWeek = 7;
    let isWritingReminderForMonth;

    switch (frequency) {
      case WritingReminderType.Monthly:
        // Generate reminder days for once a month
        isWritingReminderForMonth = this.isReminderDue(verifiedAt);
        return {
          writingReminderFrequency: WritingReminderType.Monthly,
          isWritingReminderDay: isWritingReminderForMonth,
        };
      case WritingReminderType.OnceAWeek:
        // Generate reminder days for once a week
        reminderDays = this.generateReminderDays(signUpDay, 1, totalDaysInWeek);
        break;
      case WritingReminderType.BiWeekly:
        // Generate reminder days for bi-weekly
        reminderDays = this.generateReminderDays(signUpDay, 2, totalDaysInWeek);
        break;
      case WritingReminderType.FourTimesAWeek:
        // Generate reminder days for four times a week
        reminderDays = this.generateReminderDays(signUpDay, 4, totalDaysInWeek);
        break;
      case WritingReminderType.Daily:
        // For daily reminders, every day of the week is a reminder day
        reminderDays = this.generateReminderDays(
          signUpDay,
          totalDaysInWeek,
          totalDaysInWeek
        );
        break;
      case WritingReminderType.None:
        return { writingReminderFrequency: 0, isWritingReminderDay: false };
      default:
        return { writingReminderFrequency: 0, isWritingReminderDay: false };
    }

    // Check if it is one week after account verification or not.
    // We don't send writing reminders till the account is one week old.
    const currentDate = new Date();
    const verifiedAtObj = new Date(verifiedAt);
    const oneWeekInMilliseconds = 7 * 24 * 60 * 60 * 1000;
    const timeDifference = currentDate - verifiedAtObj;

    const isWritingReminderDay =
      reminderDays.includes(dayOfWeek) &&
      timeDifference > oneWeekInMilliseconds;

    return {
      writingReminderFrequency: frequency,
      isWritingReminderDay,
    };
  }

  async filterUsersOnSubscriptions(users) {
    return users.filter((user) => {
      if (!user.config.emailPreferences) return false;
      const { writingReminders, memoryActivities, generalUpdates, newOffers } =
        user.config.emailPreferences;

      const writingRemindersValid =
        writingReminders && writingReminders.frequency !== 0;
      const memoryActivitiesValid = memoryActivities === true;
      const generalUpdatesValid = generalUpdates === true;
      const newOffersValid = newOffers === true;

      return (
        writingRemindersValid ||
        memoryActivitiesValid ||
        generalUpdatesValid ||
        newOffersValid
      );
    });
  }

  async getUserListForDailyMail() {
    let users = await this.fetchUsers();
    users = await this.filterUsersOnSubscriptions(users);
    const results = [];

    for (const user of users) {
      const [memories, notifications] = await Promise.all([
        this.fetchMemoriesForUser(user.cognito_uid),
        this.fetchNotificationsForUser(user.cognito_uid),
      ]);

      const formattedMemories = memories.map((memory) => ({
        id: memory.id,
        description: memory.description,
        subject: memory.subject,
      }));

      let writingReminderFrequency = null;
      let isWritingReminderDay = false;
      if (
        user.config.emailPreferences &&
        user.config.emailPreferences.writingReminders
      ) {
        const reminderConfig = this.isWritingReminderDay(
          user.config.emailPreferences.writingReminders,
          user.verified_at
        );
        writingReminderFrequency = reminderConfig.writingReminderFrequency;
        isWritingReminderDay = reminderConfig.isWritingReminderDay;
      }

      results.push({
        userDetails: {
          cognitoUid: user.cognito_uid,
          config: user.config,
          primaryEmail: user.primary_email,
          first_name: user.first_name,
          last_name: user.last_name,
          is_24hr_no_memory_survey_sent: user.is_24hr_no_memory_survey_sent,
          is_72hr_no_memory_survey_sent: user.is_72hr_no_memory_survey_sent,
          is_first_memory_survey_sent: user.is_first_memory_survey_sent,
          created_at: user.created_at,
          accountAge: this.calculateAccountAge(user.verified_at),
          verifiedAt: user.verified_at,
          isWritingReminderDay,
          writingReminderFrequency,
          emailPreferences: user.config.emailPreferences,
        },
        memories: formattedMemories,
        notifications,
      });
    }

    return results;
  }

  async updateEmailFlagInDb(user, flag) {
    const updateData = {};
    updateData[flag] = true;

    const result = await this.user.update(updateData, {
      where: { cognito_uid: user.cognitoUid },
    });

    return result;
  }

  async updateUserFlags(type, userDetails) {
    if (type.includes(EmailPartType.MEMORY_CREATION_REMINDER_24_HOURS_PART)) {
      await this.updateEmailFlagInDb(
        userDetails,
        'is_24hr_no_memory_survey_sent'
      );
    } else if (
      type.includes(EmailPartType.MEMORY_CREATION_REMINDER_72_HOURS_PART)
    ) {
      await this.updateEmailFlagInDb(
        userDetails,
        'is_72hr_no_memory_survey_sent'
      );
    } else if (type.includes(EmailPartType.FIRST_MEMORY_CONGRATS_PART)) {
      await this.updateEmailFlagInDb(
        userDetails,
        'is_24hr_no_memory_survey_sent'
      );
      await this.updateEmailFlagInDb(
        userDetails,
        'is_72hr_no_memory_survey_sent'
      );
      await this.updateEmailFlagInDb(
        userDetails,
        'is_first_memory_survey_sent'
      );
    }
  }

  async updateSentEmailHistory(type, userDetails, partPromptId = null) {
    const typeString = type.join(',');

    await this.sentEmailHistory.create({
      user_id: userDetails.cognitoUid,
      user_email: userDetails.primaryEmail,
      sent_mail_type: typeString,
      prompt_id: partPromptId,
    });
  }

  async sendNonCompositeEmails(nonCompositeEmail, userDetails) {
    const { primaryEmail, cognitoUid } = userDetails;
    const [nonCompositeEmailType] = nonCompositeEmail;
    let templateID;
    const token = generateUnsubscribeToken(cognitoUid);
    const unsubscribeURL = `${WEBAPP_BASE_URL}/unsubscribe?userID=${cognitoUid}&token=${token}&emailtype=ALL`;
    if (nonCompositeEmailType == 'WS2') {
      const templates = [
        EmailTemplate.WelcomeSeriesMail2VersionA,
        EmailTemplate.WelcomeSeriesMail2VersionB,
      ];

      const randomIndex = Math.floor(Math.random() * templates.length);
      templateID = templates[randomIndex];
    } else if (nonCompositeEmailType == 'WS3') {
      templateID = EmailTemplate.WelcomeSeriesMail3;
    }

    const emailTemplateInfo = {
      data: { unsubscribeURL },
      templateID,
      groupID: undefined, // no group id needed. Internally managing subscriptions
      previewText: '', // would be used from tempalate in sendgrid.
    };
    const from = {
      emailId: 'arnold@mystoriesmatter.com',
      senderId: 'Arnie Papp',
    };

    await this.emailService.sendMailWithDynamicTemplate(
      null,
      primaryEmail,
      '',
      emailTemplateInfo,
      from
    );

    // update user config with correct welcome email sent
    const configData = await this.user.findOne({
      where: { cognito_uid: userDetails.cognitoUid },
      raw: true,
      attributes: ['config'],
    });

    const { config } = configData;

    if (nonCompositeEmailType == 'WS2') {
      config.welcomeSeries.second = true;
    } else if (nonCompositeEmailType == 'WS3') {
      config.welcomeSeries.third = true;
    }
    const result = await this.user.update(
      { config },
      {
        where: { cognito_uid: userDetails.cognitoUid },
      }
    );

    await this.updateSentEmailHistory([nonCompositeEmailType], userDetails);

    return result;
  }

  async execute() {
    try {
      const users = await this.getUserListForDailyMail();
      const responseList = [];
      logger.info(`Total Number of users to be processed : ${users.length}`);
      for (const user of users) {
        logger.info(
          `Daily mail processing started for ${user.userDetails.primaryEmail}`
        );
        try {
          const { userDetails } = user;
          const { compositeEmail, nonCompositeEmail } =
            EmailFactory.createEmail(user);
          if (compositeEmail.parts.length > 0) {
            const emailDetails = await compositeEmail.render(userDetails);

            const { subjectLine, previewText, content, type, partPromptId } =
              emailDetails;

            // WR mails will go from the emailmemories@mystoriesmatter.com emailid
            if (type.includes(EmailPartType.WRITING_REMINDER_PART)) {
              const from = {
                emailId: 'emailmemories@mystoriesmatter.com',
                senderId: 'My Stories Matter - Memories by Mail ',
                name: 'My Stories Matter - Memories by Mail',
              };
              await this.emailService.sendMailWithLocalHtml(
                userDetails.primaryEmail,
                subjectLine,
                previewText,
                content,
                type,
                from
              );
            } else {
              // non writing reminder mails will go from support@mystoriesmatter.com
              await this.emailService.sendMailWithLocalHtml(
                userDetails.primaryEmail,
                subjectLine,
                previewText,
                content,
                type
              );
            }

            logger.info(
              `Daily mail successfully sent to ${userDetails.primaryEmail}`
            );
            await this.updateUserFlags(type, userDetails);

            await this.updateSentEmailHistory(type, userDetails, partPromptId);

            responseList.push({
              userEmail: userDetails.primaryEmail,
              emailSectionSent: type,
              message: `Email Successfuly Sent`,
            });
          } else if (nonCompositeEmail.length > 0) {
            // send the welcome emails to ther user.
            await this.sendNonCompositeEmails(nonCompositeEmail, userDetails);
          } else {
            logger.info(
              `No Email to be sent for user : ${userDetails.primaryEmail}`
            );
            responseList.push({
              userEmail: userDetails.primaryEmail,
              emailSectionSent: null,
              message: `Email not sent, No section to send`,
            });
          }
        } catch (error) {
          logger.info(
            `Error occured while processing mail for user ${user.userDetails.primaryEmail}`
          );
          logger.info(`Error: ${error.message}`);
          responseList.push({
            userEmail: user.userDetails.primaryEmail,
            emailSectionSent: null,
            message: `Error in sending email: ${error.message}`,
          });
        }
        logger.info(
          `Daily mail processing finished for ${user.userDetails.primaryEmail}`
        );
      }
      logger.info('Cron Processing Info: ');
      let formattedResponseString = '';
      responseList.forEach((response) => {
        const tempResponseString = `${response.userEmail}, ${response.emailSectionSent}, ${response.message}\n`;
        formattedResponseString += tempResponseString;
        logger.info(tempResponseString);
      });
      return formattedResponseString;
    } catch (err) {
      logger.info(
        `Error occured in DailyMailService.execute {Catch all}: ${err.message}`
      );
      logger.info(err.stack);
      return 'Error occured in DailyMailService.execute';
    }
  }

  static create() {
    const service = new DailyMailService(
      User,
      SentEmailHistory,
      Memory,
      Notification,
      new EmailService()
    );
    return service;
  }
};
