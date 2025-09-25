/* eslint-disable no-return-assign, no-restricted-syntax, no-await-in-loop, no-unused-vars, no-param-reassign, guard-for-in */
const Sequelize = require('sequelize');
const fs = require('fs').promises;
const path = require('path');
const AppType = require('../../common/enumerations/AppType');
const Platform = require('../../common/enumerations/PlatformType');
const { envData } = require('../../config/config');
const contextLogger = require('../../core/logger');
const { callMemoryService } = require('../../core/serviceCallUtils');
const EmailService = require('../email/SendgridEmailByDynamicTemplate');

const logger = contextLogger.getContext('', {
  file: 'ValentinesDayPromoEmailService.js',
});
const { User } = require('../../models');
const Notification = require('../../common/enumerations/Notification');

const directoryPath = path.join(process.cwd(), 'reports');
const valentinesDayPromoEmailReportName = 'valentinesDayPromoEmailReport.csv';
const valentinesDayPromoEmailReportPath = path.join(
  directoryPath,
  valentinesDayPromoEmailReportName
);

const { INTERNAL_CALL_USERNAME, INTERNAL_CALL_PASSWORD, WEBAPP_BASE_URL } =
  envData;
const headersObj = {
  username: INTERNAL_CALL_USERNAME,
  password: INTERNAL_CALL_PASSWORD,
  apptype: AppType.MicroService,
  platform: Platform.Other,
};

module.exports = class ValentinesDayPromoEmailService {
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
      windowEndDateTime.setMinutes(30, 0, 0); // Set to HH:30:00
    } else {
      windowEndDateTime.setMinutes(0, 0, 0); // Set to HH:00:00
    }

    const windowStartDateTime = new Date(windowEndDateTime);
    windowStartDateTime.setMinutes(windowStartDateTime.getMinutes() - 30);

    logger.info(
      `Current half-hour window calculated from ${windowStartDateTime} to ${windowEndDateTime}`
    );
    return { windowStartDateTime, windowEndDateTime };
  }

  async getMemoriesCountPerUser(cognitoIds) {
    logger.info('Fetching memories count for users');
    const getMemoriesCountUrl = `/v1/memories/count`;

    // add the cognitoIds to the request body
    const memoriesCountPerUser = await callMemoryService({
      endPoint: getMemoriesCountUrl,
      headers: headersObj,
      methodName: 'POST',
      requestBody: { userIDs: cognitoIds },
    });
    logger.info(
      `${memoriesCountPerUser.data.length} users out of ${cognitoIds.length} have memories`
    );

    const memoriesCountMap = new Map();

    memoriesCountPerUser.data.forEach((userMemory) => {
      memoriesCountMap.set(userMemory.userID, userMemory.memoriesCount);
    });

    return memoriesCountMap;
  }

  async sendPromotionalEmail(user) {
    const data = {
      firstName: user.first_name,
      url: `${WEBAPP_BASE_URL}/collection/create?p=valentines`,
    };
    const emailTemplateInfo = {
      data,
      templateID: Notification.ValentinesDayPromo,
      groupID: undefined,
      previewText: ``,
    };
    logger.info(`Sending promotional email to user ${user.cognito_uid}`);
    await this.emailService.sendMailWithDynamicTemplate(
      null,
      user.primary_email,
      ``,
      emailTemplateInfo
    );
    logger.info(`Promotional email sent to user ${user.cognito_uid}`);
  }

  async UpdateValentinePromoFlagForUser(user) {
    try {
      const { config } = user;
      config.valentineDayPromo = true;
      logger.info(
        `Updating valentineDayPromo flag for user ${user.cognito_uid}`
      );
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
      logger.info(
        `Updated valentineDayPromo flag for user ${user.cognito_uid}`
      );
    } catch (error) {
      logger.error(
        `Error occurred while updating valentineDayPromo flag for user ${user.cognito_uid}`
      );
      logger.error(error.stack);
      throw error;
    }
  }

  async getUsersForLastHalfHour(windowStartDateTime, windowEndDateTime) {
    // convert windowStartDateTime and windowEndDateTime to PST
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
    // Query for users
    // who had last_active_time in the half hour window previously
    // OR who were created in the half hour window
    // AND the valentineDayPromo flag is false
    // AND is_msm_user = 1
    const users = await this.user.findAll({
      where: {
        [Sequelize.Op.and]: [
          Sequelize.literal(
            `(JSON_UNQUOTE(JSON_EXTRACT(config, '$.valentineDayPromo')) = 'false' OR JSON_EXTRACT(config, '$.valentineDayPromo') IS NULL)`
          ),
          Sequelize.literal(`(last_active_time IS NOT NULL AND TIME(last_active_time) >= '${startTime}' AND TIME(last_active_time) < '${endTime}') OR
          (last_active_time IS NULL AND TIME(created_at) >= '${startTime}' AND TIME(created_at) < '${endTime}')`),
        ],
      },
      logging: logger.info,
    });

    logger.info(
      `Fetched ${users.length} users active in the last half-hour window`
    );
    return users.map((user) => (user = user.dataValues));
  }

  async execute() {
    try {
      // make an entry in report file for this run
      await fs.appendFile(
        valentinesDayPromoEmailReportPath,
        `\n\nValentines Day Promo Email Service started at ${new Date().toISOString()}\n`
      );
      logger.info('Starting execution of ValeintinesDayPromoEmailService');
      const { windowStartDateTime, windowEndDateTime } =
        this.getCurrentHalfHourWindow();
      const users = await this.getUsersForLastHalfHour(
        windowStartDateTime,
        windowEndDateTime
      );

      if (users.length === 0) {
        logger.info('No users found for the last half-hour window');
        return;
      }

      // convert user data into cogntito_uid vs user object map
      const userObjectMap = new Map();
      users.forEach((user) => {
        userObjectMap.set(user.cognito_uid, user);
      });

      const cognitoIds = Array.from(userObjectMap.keys());

      if (cognitoIds.length === 0) {
        logger.info(`No users found for the last half-hour window`);
        // make entry in report file if no users found
        await fs.appendFile(
          valentinesDayPromoEmailReportPath,
          `No users found for the last half-hour window - ${windowStartDateTime} to ${windowEndDateTime}\n`
        );
        return;
      }

      const memoryCountPerUserMap = await this.getMemoriesCountPerUser(
        cognitoIds
      );

      const batchSize = 500;
      for (let i = 0; i < cognitoIds.length; i += batchSize) {
        const batchCognitoIds = cognitoIds.slice(i, i + batchSize);

        for (const cognitoId of batchCognitoIds) {
          const user = userObjectMap.get(cognitoId);
          const logEntry = {
            cognito_uid: user.cognito_uid,
            primary_email: user.primary_email,
            status: 'failure',
          };

          try {
            if (memoryCountPerUserMap.has(cognitoId)) {
              await this.sendPromotionalEmail(user);
              await this.UpdateValentinePromoFlagForUser(user);
              logEntry.status = 'success';
            } else {
              logger.info(`No memories found for user ${cognitoId}`);
              logEntry.failureReason = 'No memories found';
            }
          } catch (error) {
            logger.error(
              `Failed for user ${logEntry.primary_email} (${logEntry.cognito_uid}): ${error}`
            );
            logEntry.failureReason = error.message;
          } finally {
            let logMessage = `Operation for user ${logEntry.primary_email} (${logEntry.cognito_uid}): ${logEntry.status}`;
            if (logEntry.failureReason) {
              logMessage += `, Reason: ${logEntry.failureReason}`;
            }
            logMessage += '\n';
            await fs.appendFile(valentinesDayPromoEmailReportPath, logMessage);
          }
        }
      }

      logger.info('Execution of ValentinesDayPromoEmailService completed');
    } catch (error) {
      logger.error('Error occurred in execute ::');
      logger.error(error.stack);
      throw error;
    }
  }

  static create() {
    const service = new ValentinesDayPromoEmailService(
      User,
      new EmailService()
    );
    return service;
  }
};
