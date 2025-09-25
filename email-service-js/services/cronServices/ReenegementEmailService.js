/* eslint-disable no-return-assign, no-restricted-syntax, no-await-in-loop, no-unused-vars, no-param-reassign, guard-for-in */
const Sequelize = require('sequelize');
const fs = require('fs');
const path = require('path');
const EmailService = require('../email/SendgridEmailByDynamicTemplate');
const Notification = require('../../common/enumerations/Notification');
const { User } = require('../../models/usermodels');
const contextLogger = require('../../core/logger');
const { callMemoryService } = require('../../core/serviceCallUtils');
const AppType = require('../../common/enumerations/AppType');
const Platform = require('../../common/enumerations/PlatformType');
const { envData } = require('../../config/config');

const directoryPath = path.join(process.cwd(), 'reports');
const usersWithMemoriesReportName = 'emailsToUsersWithmemories.csv';
const usersWithNoActivityReportName = 'emailsToUsersWithNoActivity.csv';
const usersWithActivityReportName = 'emailsToUsersWithActivity.csv';
const usersWithMemoriesReportPath = path.join(
  directoryPath,
  usersWithMemoriesReportName
);
const usersWithNoActivityReportPath = path.join(
  directoryPath,
  usersWithNoActivityReportName
);
const usersWithActivityReportPath = path.join(
  directoryPath,
  usersWithActivityReportName
);

const {
  INTERNAL_CALL_USERNAME,
  INTERNAL_CALL_PASSWORD,
  WEBAPP_BASE_URL,
  PROMOTIONS_UNSUBSCRIBE_GROUP,
} = envData;

const logger = contextLogger.getContext('', {
  file: 'ReenegementEmailService.js',
});

const headersObj = {
  username: INTERNAL_CALL_USERNAME,
  password: INTERNAL_CALL_PASSWORD,
  apptype: AppType.MicroService,
  platform: Platform.Other,
};

module.exports = class ReenegementEmailService {
  constructor(user, emailService) {
    this.user = user;
    this.emailService = emailService;
  }

  async UpdateUserToReengagementEmailSent(userObj) {
    try {
      const { config } = userObj;
      config.reengagementEmail = true;
      logger.info(
        `Attempting to update reengagementEmailSent for user: ${userObj.cognito_uid}`
      );

      await this.user.update(
        { config },
        {
          where: {
            cognito_uid: userObj.cognito_uid,
          },
        }
      );
      logger.info(
        `Successfully updated reengagementEmailSent for user: ${userObj.cognito_uid}`
      );
    } catch (error) {
      logger.info(
        `Error in updating user: ${userObj.cognito_uid} to reengagementEmailSent true :: ${error.message}`
      );
      throw error;
    }
  }

  getRandom40PercentUsers(usersMap) {
    // Convert the map to an array to facilitate operations
    const usersArray = Array.from(usersMap.keys());

    // Calculate 40% of the users for selection
    const selectionSize = Math.max(1, Math.floor(usersArray.length * 0.4));

    // Shuffle the array to randomize user selection
    const shuffledUsers = usersArray.sort(() => 0.5 - Math.random());

    // Select the first 40% of users after shuffling
    const selectedUsers = shuffledUsers.slice(0, selectionSize);
    logger.info(
      `Selected ${selectionSize} users out of ${usersArray.length} for random 40%`
    );

    const midIndex = Math.ceil(selectedUsers.length / 2);
    const firstHalf = selectedUsers.slice(0, midIndex);
    const secondHalf = selectedUsers.slice(midIndex);

    const selectedUsersMap = new Map();

    // Assign version 'A' to users in the first half
    firstHalf.forEach((userJson) => {
      const userData = usersMap.get(userJson);
      const userKeyWithVersion = { ...userJson, version: 'A' };
      selectedUsersMap.set(userKeyWithVersion, userData);
    });

    // Assign version 'B' to users in the second half
    secondHalf.forEach((userJson) => {
      const userData = usersMap.get(userJson);
      const userKeyWithVersion = { ...userJson, version: 'B' };
      selectedUsersMap.set(userKeyWithVersion, userData);
    });

    logger.info(
      `Divided selected users into two halves with ${firstHalf.length} and ${secondHalf.length} users`
    );
    return selectedUsersMap;
  }

  getRandomTemplateId(templateVersions) {
    const randomIndex = Math.floor(Math.random() * templateVersions.length);
    return templateVersions[randomIndex];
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
    // AND the reengagementEmail flag is false
    // AND is_msm_user = 1
    const users = await this.user.findAll({
      where: {
        [Sequelize.Op.and]: [
          Sequelize.literal(
            `(JSON_UNQUOTE(JSON_EXTRACT(config, '$.reengagementEmail')) = 'false' OR JSON_EXTRACT(config, '$.reengagementEmail') IS NULL)`
          ),
          Sequelize.literal(`is_msm_user = 1 AND (
          (last_active_time IS NOT NULL AND TIME(last_active_time) >= '${startTime}' AND TIME(last_active_time) < '${endTime}') OR
          (last_active_time IS NULL AND TIME(created_at) >= '${startTime}' AND TIME(created_at) < '${endTime}')
        )`),
        ],
      },
      logging: logger.info,
    });

    logger.info(
      `Fetched ${users.length} users active in the last half-hour window`
    );
    return users.map((user) => (user = user.dataValues));
  }

  async getRecentMemories(uid) {
    logger.info(`Fetching recent memories for user: ${uid}`);
    const getRecentMemories =
      '/v1/memories/list?orderBy=occurredDate&status=1&filterBy=me';
    let memoriesObj = {};

    headersObj.userid = uid;
    memoriesObj = await callMemoryService({
      endPoint: getRecentMemories,
      headers: headersObj,
      methodName: 'GET',
    });
    logger.info(`Fetched ${memoriesObj.data.length} memories for user: ${uid}`);
    return memoriesObj.data;
  }

  async sendEmailToUsersWithMoreThanOneMemory(usersWithMoreThanOneMemory) {
    const selectedUsersWithMoreThanOneMemory = this.getRandom40PercentUsers(
      usersWithMoreThanOneMemory
    );

    logger.info(`Sending emails to users with more than one memory`);

    for (const [key, value] of selectedUsersWithMoreThanOneMemory) {
      const memoriesArray = value;
      const userObj = key;

      // Separate memories with and without previewImage
      const memoriesWithImage = memoriesArray.filter(
        (memory) => 'previewImage' in memory && memory.previewImage
      );
      const sortedMemories = memoriesWithImage.sort(
        (a, b) => b.body.preview.length - a.body.preview.length
      );

      if (sortedMemories.length < 1) {
        const memoriesWithoutImage = memoriesArray.filter(
          (memory) => !('previewImage' in memory && memory.previewImage)
        );
        // Sort memories without previewImage by the length of the previewText
        const sortedMemoriesWithoutImage = memoriesWithoutImage.sort(
          (a, b) => b.body.preview.length - a.body.preview.length
        );

        // Add memories without previewImage to the end of the sortedMemories array
        sortedMemories.push(...sortedMemoriesWithoutImage);
      }

      const topThreeMemories = sortedMemories.slice(0, 3);

      // send the mail
      const memoryDataForMail = topThreeMemories.map((memory) => {
        return {
          memoryImage: memory.previewImage,
          memoryYear: new Date(memory.date.occurred).getFullYear(),
          memoryTitle: memory.title,
          memoryPreview: memory.body.preview,
        };
      });

      // sort the memories based on the memory year
      memoryDataForMail.sort((a, b) => b.memoryYear - a.memoryYear);
      const subjectMemoryTitle = topThreeMemories[0].title;
      if (userObj && userObj.provider_name === 'cognito') {
        userObj.provider_name = 'email';
      }
      const provider = userObj.provider_name || 'email';

      const groupID = +PROMOTIONS_UNSUBSCRIBE_GROUP;

      const templateID =
        userObj.version === 'A'
          ? Notification.ReengagementEmailForUsersWithMemoriesVersionA
          : Notification.ReengagementEmailForUsersWithMemoriesVersionB;

      const emailTemplateInfo = {
        data: { subjectMemoryTitle, provider, memoryData: memoryDataForMail },
        templateID,
        groupID,
        previewText:
          'Your treasured memories just got a new makeover, check them out now!',
      };
      logger.info(
        `Preparing to send email with template ID: ${templateID} to user: ${userObj.cognito_uid}`
      );
      await this.emailService.sendMailWithDynamicTemplate(
        null,
        userObj.primary_email,
        '',
        emailTemplateInfo
      );
      await this.UpdateUserToReengagementEmailSent(userObj);

      logger.info(
        `Email sent with template ID: ${templateID} to user: ${userObj.cognito_uid}`
      );
      const logEntry = `${userObj.cognito_uid},${userObj.primary_email},${templateID}`;

      fs.appendFile(usersWithMemoriesReportPath, logEntry, (err) => {
        if (err) {
          logger.error(
            `Error in writing to file ${usersWithMemoriesReportPath} :: ${err.message}`
          );
          throw err;
        }
      });
    }
  }

  async sendMailToUsersWithNoActivity(usersWithNoActivity) {
    logger.info(`Sending emails to users with no activity`);
    const selectedUsersWithNoActivity =
      this.getRandom40PercentUsers(usersWithNoActivity);
    for (const [key, value] of selectedUsersWithNoActivity) {
      const userObj = key;

      const hardcodedPopularPrompts = [
        {
          promptId: '4893yx6375',
          promptQuestion:
            'What are some important lessons you’ve learned in life?',
          image:
            'https://images.unsplash.com/photo-1599842277567-5af0354c0021?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          url: `${WEBAPP_BASE_URL}/memories/create?prompt=4893yx6375`,
        },
        {
          promptId: 'y4306y430x',
          promptQuestion: 'What was your earliest memory?',
          image:
            'https://images.unsplash.com/photo-1611957082175-f86766b052ba?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80',
          url: `${WEBAPP_BASE_URL}/memories/create?prompt=y4306y430x`,
        },
        {
          promptId: 'x834yx0347',
          promptQuestion:
            'Write about a period of your life during which you underwent a major change',
          image:
            'https://images.unsplash.com/photo-1593347535897-06149dba667c?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
          url: `${WEBAPP_BASE_URL}/memories/create?prompt=x834yx0347`,
        },
      ];
      const templateID =
        userObj.version === 'A'
          ? Notification.ReengagementEmailForUsersWithNoActivityVersionA
          : Notification.ReengagementEmailForUsersWithNoActivityVersionB;
      if (userObj && userObj.provider_name === 'cognito') {
        userObj.provider_name = 'email';
      }
      const emailTemplateInfo = {
        templateID,
        groupID: +PROMOTIONS_UNSUBSCRIBE_GROUP,
        data: {
          firstName: userObj.first_name,
          lastName: userObj.last_name,
          promptData: hardcodedPopularPrompts,
          provider: userObj.provider_name || 'email',
        },
        previewText: `We have some important news for you, but time is ticking.`,
      };
      logger.info(
        `Preparing to send email with template ID: ${templateID} to user: ${userObj.cognito_uid}`
      );

      await this.emailService.sendMailWithDynamicTemplate(
        null,
        userObj.primary_email,
        '',
        emailTemplateInfo
      );
      await this.UpdateUserToReengagementEmailSent(userObj);

      const logEntry = `${userObj.cognito_uid},${userObj.primary_email},${templateID}`;
      fs.appendFile(usersWithNoActivityReportPath, logEntry, (err) => {
        if (err) {
          logger.error(
            `Error in writing to file ${usersWithNoActivityReportPath} :: ${err.message}`
          );
          throw err;
        }
      });
      logger.info(
        `Email sent with template ID: ${templateID} to user: ${userObj.cognito_uid}`
      );
    }
  }

  async sendMailToUsersWithActivity(usersWithActivity) {
    const selectedUsersWithActivity =
      this.getRandom40PercentUsers(usersWithActivity);
    logger.info(`Sending emails to users with activity`);
    for (const [key, value] of selectedUsersWithActivity) {
      const activityData = value;
      const userObj = key;

      // select memories to send in the mail
      const memoriesToSend = [];
      for (const activityType in activityData) {
        const memories = activityData[activityType];
        if (memories.length > 0) {
          memoriesToSend.push(...memories);
        }
      }

      // separate memories with image list and without image list
      const memoriesWithImages = memoriesToSend.filter(
        (memory) => 'images' in memory && memory.images.length > 0
      );

      const sortedMemories = memoriesWithImages.sort(
        (a, b) => b.preview.length - a.preview.length
      );

      if (sortedMemories.length < 1) {
        const memoriesWithoutImages = memoriesToSend.filter(
          (memory) => !('images' in memory && memory.images.length > 0)
        );
        const sortedMemoriesWithoutImages = memoriesWithoutImages.sort(
          (a, b) => b.preview.length - a.preview.length
        );
        sortedMemories.push(...sortedMemoriesWithoutImages);
      }

      const topThreeMemories = sortedMemories.slice(0, 3);
      const memoryDataForMail = topThreeMemories.map((memory) => {
        return {
          memoryImage: memory.images[0] || '',
          memoryYear: new Date(memory.date).getFullYear(),
          memoryTitle: memory.subject,
          memoryPreview: memory.preview,
        };
      });

      memoryDataForMail.sort((a, b) => b.memoryYear - a.memoryYear);
      if (userObj && userObj.provider_name === 'cognito') {
        userObj.provider_name = 'email';
      }
      const provider = userObj.provider_name || 'email';
      const groupID = +PROMOTIONS_UNSUBSCRIBE_GROUP;

      const templateID =
        userObj.version === 'A'
          ? Notification.ReengagementEmailForUsersWithNoMemoriesButActivityVersionA
          : Notification.ReengagementEmailForUsersWithNoMemoriesButActivityVersionB;

      const emailTemplateInfo = {
        data: { provider, memoryData: memoryDataForMail },
        templateID,
        groupID,
        previewText:
          'Your treasured memories just got a new makeover, check them out now!',
      };

      logger.info(
        `Preparing to send email with template ID: ${templateID} to user: ${userObj.cognito_uid}`
      );

      await this.emailService.sendMailWithDynamicTemplate(
        null,
        userObj.primary_email,
        '',
        emailTemplateInfo
      );
      await this.UpdateUserToReengagementEmailSent(userObj);

      logger.info(
        `Email sent with template ID: ${templateID} to user: ${userObj.cognito_uid}`
      );
      const logEntry = `${userObj.cognito_uid},${userObj.primary_email},${templateID}`;
      fs.appendFile(usersWithActivityReportPath, logEntry, (err) => {
        if (err) {
          logger.error(
            `Error in writing to file ${usersWithActivityReportPath} :: ${err.message}`
          );
          throw err;
        }
      });
    }
  }

  async getUserActivitySummary(usersWithNoMemories) {
    // get the list of keys as it will be a list of all users.
    const usersWithNoMemoriesList = Array.from(usersWithNoMemories.keys());
    const userIdsWithNoMemoriesList = usersWithNoMemoriesList.map((userObj) => {
      return userObj.cognito_uid;
    });

    logger.info(`Fetching activity summary for users with no memories`);
    const getActivitySummary = '/v1/memories/activity/summary';

    const activitiesObj = await callMemoryService({
      endPoint: getActivitySummary,
      headers: headersObj,
      methodName: 'GET',
      requestBody: { userIds: userIdsWithNoMemoriesList },
    });

    if (activitiesObj.code !== 200) {
      logger.info(
        `Error in fetching activity summary for users ${userIdsWithNoMemoriesList} :: ${activitiesObj.message}`
      );
      throw new Error(
        `Error in fetching activity summary for users : ${activitiesObj.message}`
      );
    }
    logger.info(`Fetched activity summary for users with no memories`);

    const { data } = activitiesObj;

    // we need to split usersWithNoMemories in 2 separate maps - one with no activity on our website and the other with some activity on our website.
    // we will do it by looking up cognito ids in the data map.
    // if the cognito id is present in the data map, it means the user has some activity on our website.
    // if the cognito id is not present in the data map, it means the user has no activity on our website.
    const usersWithNoActivity = new Map();
    const usersWithActivity = new Map();
    for (const [key, value] of usersWithNoMemories) {
      if (data[key.cognito_uid]) {
        usersWithActivity.set(key, data[key.cognito_uid]);
      } else {
        usersWithNoActivity.set(key, value);
      }
    }
    logger.info(`Users with no activity: ${usersWithNoActivity.size}`);
    logger.info(`Users with activity: ${usersWithActivity.size}`);

    return { usersWithNoActivity, usersWithActivity };
  }

  async execute() {
    // step 1.
    // fetch all migrated users who either have last_active_time or created_at timestamp in the last half hour window.
    // also check if reengagementEmailSent = false;
    logger.info('Starting execution of ReenegementEmailService');
    const { windowStartDateTime, windowEndDateTime } =
      this.getCurrentHalfHourWindow();
    const users = await this.getUsersForLastHalfHour(
      windowStartDateTime,
      windowEndDateTime
    );

    if (users.length == 0) {
      logger.info(
        'No users found for reengagment in the last half hour window. Exiting the service.'
      );
      return;
    }

    logger.info(`Fetched ${users.length} users for reengagement`);

    // step 2.
    // for each user in the list call the recent memories endpoint for the user and check if the user has 1 or more memories.
    // create a map which will hold uid as key and memmories list as value.
    const usersWithMoreThanOneMemory = new Map();
    const usersWithNoMemories = new Map();
    for (const user of users) {
      const memories = await this.getRecentMemories(user.cognito_uid);
      logger.info(
        `Number of memories ${memories.length} for user ${user.cognito_uid}`
      );
      if (memories.length >= 1) {
        usersWithMoreThanOneMemory.set(user, memories);
      } else {
        usersWithNoMemories.set(user, memories);
      }
    }

    // send the mail to users with more than one memory and update the reengagementEmailSent flag to true.
    if (usersWithMoreThanOneMemory.size > 0) {
      logger.info('Sending emails to users with more than one memory');
      await this.sendEmailToUsersWithMoreThanOneMemory(
        usersWithMoreThanOneMemory
      );
    } else {
      logger.info('No users found with more than one memory');
    }

    // The processing can end here if there are no users with no memories
    if (usersWithNoMemories.size === 0) {
      logger.info('No users found with no memories');
      return;
    }

    // split the other map (usersWithNoMemories) into two maps - one with no content on our website (likes, comments, replies, mindpops) and the other with some content on our website.
    const { usersWithNoActivity, usersWithActivity } =
      await this.getUserActivitySummary(usersWithNoMemories);

    if (usersWithNoActivity.size > 0) {
      logger.info('Sending emails to users with no activity');
      await this.sendMailToUsersWithNoActivity(usersWithNoActivity);
    } else {
      logger.info('No users found with no activity and no memories');
    }

    if (usersWithActivity.size > 0) {
      logger.info('Sending emails to users with activity');
      await this.sendMailToUsersWithActivity(usersWithActivity);
    } else {
      logger.info('No users found with activity and no memories');
    }

    logger.info('Completed execution of ReenegementEmailService');
  }

  static create() {
    const service = new ReenegementEmailService(User, new EmailService());
    return service;
  }
};
