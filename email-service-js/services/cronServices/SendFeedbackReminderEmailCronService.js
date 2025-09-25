/* eslint-disable no-restricted-syntax */
/* eslint-disable no-await-in-loop */
const Sequelize = require('sequelize');
const contextLogger = require('../../core/logger');
const { User } = require('../../models/usermodels');
const EmailService = require('../email/SendgridEmailByDynamicTemplate');
const Notification = require('../../common/enumerations/Notification');
const { envData } = require('../../config/config');

const { SURVEY_UNSUBSCRIBE_GROUP } = envData;

const logger = contextLogger.getContext('', {
  file: 'SendFeedbackReminderEmailCronService.js',
});

module.exports = class SendFeedbackReminderEmailCronService {
  constructor(user, emailService) {
    this.user = user;
    this.emailService = emailService;
  }

  getCurrentHalfHourWindow() {
    // Get current time
    const currentDateTime = new Date();

    const currentMinutes = currentDateTime.getMinutes();
    const windowEndDateTime = new Date(currentDateTime);

    // Adjust minutes to the start of the half-hour window
    if (currentMinutes >= 30) {
      windowEndDateTime.setMinutes(30, 0, 0);
    } else {
      windowEndDateTime.setMinutes(0, 0, 0);
    }

    const windowStartDateTime = new Date(windowEndDateTime);
    windowStartDateTime.setMinutes(windowStartDateTime.getMinutes() - 30);

    return { windowStartDateTime, windowEndDateTime };
  }

  async getUsersWhoReceievedFeedbackEmail(
    windowStartDateTime,
    windowEndDateTime
  ) {
    const formatTime = (date) => {
      const options = {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      };
      return date.toLocaleTimeString('en-US', options);
    };

    const startTime = formatTime(windowStartDateTime);
    const endTime = formatTime(windowEndDateTime);

    logger.info(`Fetching users active between ${startTime} and ${endTime}`);
    const users = await this.user.findAll({
      where: {
        [Sequelize.Op.and]: [
          // first condition to check if feedbackReminder flag is false or null
          // this is to ensure that we don't send reminder to users who have received reminder already
          {
            [Sequelize.Op.or]: [
              Sequelize.literal(
                `JSON_UNQUOTE(JSON_EXTRACT(config, '$.feedbackReminder')) = 'false'`
              ),
              Sequelize.literal(
                `JSON_EXTRACT(config, '$.feedbackReminder') IS NULL`
              ),
            ],
          },

          // second condition to check if user is active between the time window
          // if last_active_time is not null, then check if it is between the time window
          // if last_active_time is null, then check if created_at is between the time window
          {
            [Sequelize.Op.or]: [
              {
                last_active_time: {
                  [Sequelize.Op.not]: null,
                  [Sequelize.Op.and]: [
                    Sequelize.where(
                      Sequelize.fn('TIME', Sequelize.col('last_active_time')),
                      '>=',
                      startTime
                    ),
                    Sequelize.where(
                      Sequelize.fn('TIME', Sequelize.col('last_active_time')),
                      '<',
                      endTime
                    ),
                  ],
                },
              },
              {
                last_active_time: null,
                [Sequelize.Op.and]: [
                  Sequelize.where(
                    Sequelize.fn('TIME', Sequelize.col('created_at')),
                    '>=',
                    startTime
                  ),
                  Sequelize.where(
                    Sequelize.fn('TIME', Sequelize.col('created_at')),
                    '<',
                    endTime
                  ),
                ],
              },
            ],
          },
        ],
        // third condition to check if feedback email is sent
        // this is to ensure that we send reminder to users who have already received feedback mails
        is_feedback_email_sent: true,
      },
    });

    logger.info(
      `Fetched ${users.length} users active between ${startTime} and ${endTime}`
    );

    return users.map((user) => ({ ...user.dataValues }));
  }

  async updateFeedbackReminderFlag(user) {
    const { config } = user;
    config.feedbackReminder = true;
    logger.info(`Updating feedbackReminder flag for user ${user.cognito_uid}`);
    await this.user.update(
      {
        config,
      },
      {
        where: {
          cognito_uid: user.cognito_uid,
        },
      }
    );
    logger.info(`Updated feedbackReminder flag for user ${user.cognito_uid}`);
  }

  async sendFeedbackReminderEmail(user) {
    const data = {
      firstName: user.first_name,
    };
    const emailTemplateInfo = {
      data,
      templateID: Notification.FeedbackReminder,
      groupID: +SURVEY_UNSUBSCRIBE_GROUP,
      previewText: `Feedback Reminder`,
    };
    logger.info(`Sending feedback reminder email to user ${user.cognito_uid}`);
    await this.emailService.sendMailWithDynamicTemplate(
      null,
      user.primary_email,
      `Feedback Reminder`,
      emailTemplateInfo
    );
    logger.info(`Sent feedback reminder email to user ${user.cognito_uid}`);
  }

  async execute() {
    // get all the users who have received feedback email

    try {
      const { windowStartDateTime, windowEndDateTime } =
        this.getCurrentHalfHourWindow();

      // get all the users who have received feedback email in last time window
      const users = await this.getUsersWhoReceievedFeedbackEmail(
        windowStartDateTime,
        windowEndDateTime
      );

      // send reminder mail to these users.
      for (const user of users) {
        try {
          await this.sendFeedbackReminderEmail(user);
          await this.updateFeedbackReminderFlag(user);
        } catch (error) {
          logger.error(
            `Error in sending mail to user ${user.cognito_uid} :: ${error.message}`
          );
        }
      }
    } catch (error) {
      logger.error(
        `Error occured in SendFeedbackReminderEmailCronService :: ${error.message}`
      );
      logger.error(error.stack);
    }
  }

  static create() {
    const service = new SendFeedbackReminderEmailCronService(
      User,
      new EmailService()
    );
    return service;
  }
};
