/* eslint-disable no-restricted-syntax */
/* eslint-disable no-await-in-loop */
/* eslint-disable camelcase */
const Sequelize = require('sequelize');
const { User } = require('../../models/usermodels');
const { Memory } = require('../../models/memorymodels');
const EmailService = require('../email/SendgridEmailByDynamicTemplate');
const contextLogger = require('../../core/logger');
const Notification = require('../../common/enumerations/Notification');

const {
  getWordsWroteCount,
  getMemoryAndMindPopsCount,
  getAnsweredPromptsCount,
  getViewsLikesCommentsCount,
  getPhotosCount,
  getTopPublishedMemoryByWordCount,
  getTopPublishedMemoryByInteraction,
  userHasPublicSharedMemory,
} = require('../../query/rawQuery');

const { envData } = require('../../config/config');

const {
  WEBAPP_BASE_URL,
  PROMOTIONS_UNSUBSCRIBE_GROUP,
  RECAP_EMAIL_MIN_STATS_SCORE,
} = envData;

const logger = contextLogger.getContext('', {
  file: 'Send2024KickOffEmailCronService.js',
});

module.exports = class Send2024KickOffEmailCronService {
  constructor(user, emailService, memory) {
    this.user = user;
    this.emailService = emailService;
    this.memory = memory;
  }

  async getCountOfWordsWrote(userID) {
    try {
      const result = await getWordsWroteCount(userID);
      return result;
    } catch (error) {
      logger.error(' Error occurred in the getCountOfWordsWrote ::');
      logger.error(error.stack);
      throw error;
    }
  }

  async getCountOfMemoryAndMindPops(userID) {
    try {
      const result = await getMemoryAndMindPopsCount(userID);
      return result;
    } catch (error) {
      logger.error(' Error occurred in the getCountOfMemoryAndMindPops ::');
      logger.error(error.stack);
      throw error;
    }
  }

  async getCountOfAnsweredPrompts(userID) {
    try {
      const result = await getAnsweredPromptsCount(userID);
      return result;
    } catch (error) {
      logger.error(' Error occurred in the getCountOfAnsweredPrompts ::');
      logger.error(error.stack);
      throw error;
    }
  }

  async getCountOfViewsLikesComments(userID) {
    try {
      const result = await getViewsLikesCommentsCount(userID);
      return result;
    } catch (error) {
      logger.error(' Error occurred in the getCountOfViewsLikesComments ::');
      logger.error(error.stack);
      throw error;
    }
  }

  async getCountOfPhotos(userID) {
    try {
      const result = await getPhotosCount(userID);
      return result;
    } catch (error) {
      logger.error(' Error occurred in the getCountOfPhotos ::');
      logger.error(error.stack);
      throw error;
    }
  }

  getImageUrlsFromMemoryContents(doc) {
    const imagesUrls = [];

    function extractImagesFromContent(content) {
      content.forEach((item) => {
        if (item.type === 'image' && item.attrs && item.attrs.src) {
          imagesUrls.push(item.attrs.src);
        }
        if (item.content) {
          extractImagesFromContent(item.content);
        }
      });
    }

    if (doc && doc.content) {
      extractImagesFromContent(doc.content);
    }
    return imagesUrls;
  }

  async getTopPublishedMemoryByInteraction(userID) {
    try {
      const memoryDetails = {};
      const result = await getTopPublishedMemoryByInteraction(userID);
      if (result && result.length) {
        const [memoryData] = result;
        const {
          id,
          title,
          content,
          comment_count,
          reply_count,
          view_count,
          reaction_count,
        } = memoryData;
        const viewCount =
          comment_count + reply_count + view_count + reaction_count;
        const memoryImage = this.getImageUrlsFromMemoryContents(
          JSON.parse(content)
        );
        memoryDetails.id = id;
        memoryDetails.title = title;
        memoryDetails.content = content;
        memoryDetails.viewCount = viewCount;
        memoryDetails.image =
          memoryImage && memoryImage.length
            ? memoryImage[0]
            : 'https://mystoriesmatter-prod-public-media.s3.amazonaws.com/email-template-images/placeholder.png';
      }
      return memoryDetails;
    } catch (error) {
      logger.error(
        ' Error occurred in the getTopPublishedMemoryByInteraction ::'
      );
      logger.error(error.stack);
      throw error;
    }
  }

  async getTopPublishedMemoryByWordCount(userID) {
    try {
      let memoryData = [];
      const memoryDetails = await getTopPublishedMemoryByWordCount(userID);
      if (memoryDetails && memoryDetails.length) {
        [memoryData] = memoryDetails;
        const memoryImage = this.getImageUrlsFromMemoryContents(
          JSON.parse(memoryData.content)
        );
        memoryData.image =
          memoryImage && memoryImage.length
            ? memoryImage[0]
            : 'https://mystoriesmatter-prod-public-media.s3.amazonaws.com/email-template-images/placeholder.png';
      }

      return memoryData;
    } catch (error) {
      logger.error(
        ' Error occurred in the getTopPublishedMemoryByWordCount ::'
      );
      logger.error(error.stack);
      throw error;
    }
  }

  async getAchievements(userID) {
    try {
      let topPublishedMemory = [];
      let showNumWords = false;
      let showNumMemories = false;
      let showNumPromptsAnswered = false;
      let showViewsInteractions = false;
      let showNumPhotos = false;
      let showNumPageBooks = false;
      let showTopPublishedMemoryByWordCount = false;
      let showTopPublishedMemoryByInteractions = false;
      // Get count of words wrote in 2023
      const countWords = await this.getCountOfWordsWrote(userID);
      const numWords = countWords;

      // Get count of publishe or Draft memory and mind pops
      const memorymindpop = await this.getCountOfMemoryAndMindPops(userID);
      const [memoryCount] = memorymindpop;
      const numMemories = memoryCount.total_count;

      // Get count of answered prompts
      const countOfAnsweredPrompts = await this.getCountOfAnsweredPrompts(
        userID
      );
      const [promptsAnswered] = countOfAnsweredPrompts;
      const numPromptsAnswered = promptsAnswered.promptCount;

      // Get count of views,likes and comments on shared memory
      const viewsInteractions = await this.getCountOfViewsLikesComments(userID);

      // Get photo count in all the memories
      const photos = await this.getCountOfPhotos(userID);
      const [photoCount] = photos;
      const numPhotos = Math.round(photoCount.photo_count);

      const numPageBooks = Math.round(numWords / 300);

      // Find if user has shared or public memory
      const sharedPublicMemoryIDs = await userHasPublicSharedMemory(userID);

      if (sharedPublicMemoryIDs && sharedPublicMemoryIDs.length) {
        // Get top published memory of the year based on interactions
        topPublishedMemory = await this.getTopPublishedMemoryByInteraction(
          userID
        );

        if (topPublishedMemory && topPublishedMemory.viewCount > 10) {
          showTopPublishedMemoryByInteractions = true;
        } else {
          // Get top published memory of the year based on word count
          topPublishedMemory = await this.getTopPublishedMemoryByWordCount(
            userID
          );
          if (topPublishedMemory) {
            showTopPublishedMemoryByWordCount = true;
          }
        }
      } else {
        // Get top published memory of the year based on word count
        topPublishedMemory = await this.getTopPublishedMemoryByWordCount(
          userID
        );

        if (topPublishedMemory) {
          showTopPublishedMemoryByWordCount = true;
        }
      }

      if (numWords > +RECAP_EMAIL_MIN_STATS_SCORE) {
        showNumWords = true;
      }
      if (numMemories > +RECAP_EMAIL_MIN_STATS_SCORE) {
        showNumMemories = true;
      }
      if (numPromptsAnswered > +RECAP_EMAIL_MIN_STATS_SCORE) {
        showNumPromptsAnswered = true;
      }
      if (viewsInteractions > +RECAP_EMAIL_MIN_STATS_SCORE) {
        showViewsInteractions = true;
      }
      if (numPhotos > +RECAP_EMAIL_MIN_STATS_SCORE) {
        showNumPhotos = true;
      }
      if (numPageBooks > +RECAP_EMAIL_MIN_STATS_SCORE) {
        showNumPageBooks = true;
      }

      const achievements = {
        numWords,
        numMemories,
        numPromptsAnswered,
        viewsInteractions,
        numPhotos,
        numPageBooks,
        topPublishedMemory,
        showNumWords,
        showNumMemories,
        showNumPromptsAnswered,
        showViewsInteractions,
        showNumPhotos,
        showNumPageBooks,
        showTopPublishedMemoryByInteractions,
        showTopPublishedMemoryByWordCount,
      };
      return achievements;
    } catch (error) {
      logger.error(' Error occurred in the getAchievements ::');
      logger.error(error.stack);
      throw error;
    }
  }

  async UpdateUserToEmailSent(userID) {
    try {
      const isUpdate = await this.user.update(
        { is_recap_sent: true },
        {
          where: {
            cognito_uid: userID,
          },
        }
      );
      if (isUpdate && isUpdate[0] == 1) {
        logger.info(
          `Recap email has beeb sent and marked is_recap_sent to true for userID: ${userID}`
        );
      } else {
        logger.info(
          `Failed to marked is_recap_sent to true for userID: ${userID}`
        );
      }
      return isUpdate;
    } catch (error) {
      logger.error(' Error occurred in the UpdateUserToEmailSent ::');
      logger.error(error.stack);
      throw error;
    }
  }

  async sendEmail(
    templateID,
    groupID,
    firstName,
    lastName,
    primaryEmail,
    achievements
  ) {
    try {
      const emailTemplateInfo = {
        data: {
          firstName,
          lastName,
          userEmail: primaryEmail,
          achievements,
          appURL: WEBAPP_BASE_URL,
        },
        templateID,
        groupID,
        previewText: '',
      };
      await this.emailService.sendMailWithDynamicTemplate(
        null,
        primaryEmail,
        '', // instead of this subject line, sendgrid template subject line is in use.
        emailTemplateInfo
      );
    } catch (error) {
      logger.error('Error occurred in the sendEmail of Feedback Email ::');
      logger.error(error.stack);
      throw error;
    }
  }

  async getMemory(userID) {
    try {
      // check wheather the user has published or draft memory or not
      const memory = await this.memory.findAll({
        where: {
          owner_id: userID,
          status: [1, 2],
        },
        raw: true,
        limit: 1,
        attributes: ['id'],
      });
      return memory;
    } catch (error) {
      logger.error('Error occurred in the getMemory ::');
      logger.error(error.stack);
      throw error;
    }
  }

  async sendRecapEmail(userList) {
    try {
      logger.error(`Total number of users = ${userList.length}`);
      // loop through all  users and send them recap email
      for (const user of userList) {
        try {
          const { firstName, lastName, email, userID } = user;
          const groupID = +PROMOTIONS_UNSUBSCRIBE_GROUP;
          let templateID;
          const checkMemory = await this.getMemory(userID);
          if (checkMemory && checkMemory.length) {
            const achievements = await this.getAchievements(userID);
            templateID = Notification.Recap2023HasMemory;

            await this.sendEmail(
              templateID,
              groupID,
              firstName,
              lastName,
              email,
              achievements
            );
          } else {
            templateID = Notification.Recap2023HasNoMemory;
            await this.sendEmail(
              templateID,
              groupID,
              firstName,
              lastName,
              email,
              null
            );
          }
          await this.UpdateUserToEmailSent(userID);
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

    // const startTime = formatTime(windowStartDateTime);
    // const endTime = formatTime(windowEndDateTime);
    const startTime = '00:00:00';
    const endTime = '00:60:00';

    logger.info(`Fetching users active between ${startTime} and ${endTime}`);
    // Query for users
    // who had last_active_time in the half hour window previously
    // OR who were created in the half hour window
    // AND the is_recap_sent flag is false

    const users = await this.user.findAll({
      where: Sequelize.literal(`is_recap_sent = 0 AND (
          (last_active_time IS NOT NULL AND TIME(last_active_time) >= '${startTime}' AND TIME(last_active_time) < '${endTime}') OR
          (last_active_time IS NULL AND TIME(created_at) >= '${startTime}' AND TIME(created_at) < '${endTime}')
        )`),

      raw: true,
      attributes: [
        ['first_name', 'firstName'],
        ['last_name', 'lastName'],
        ['primary_email', 'email'],
        ['cognito_uid', 'userID'],
        ['config', 'config'],
      ],
      logging: true,
    });

    logger.info(
      `Fetched ${users.length} users active in the last half-hour window`
    );
    return users;
  }

  async execute() {
    try {
      // step 1.
      // fetch all users who either have last_active_time or created_at timestamp in the last half hour window.
      // also check if is_recap_sent = false;
      logger.info('Starting execution of Recap Stats email cron');
      const { windowStartDateTime, windowEndDateTime } =
        this.getCurrentHalfHourWindow();
      const users = await this.getUsersForLastHalfHour(
        windowStartDateTime,
        windowEndDateTime
      );

      if (users.length == 0) {
        logger.info(
          'No users found for recap email in the last half hour window. Exiting the service.'
        );
        return;
      }

      logger.info(`Fetched ${users.length} users for recap email`);
      await this.sendRecapEmail(users);
    } catch (error) {
      logger.error(' Error occurred in the execute ::');
      logger.error(error.stack);
      throw error;
    }
  }

  static create() {
    const service = new Send2024KickOffEmailCronService(
      User,
      new EmailService(),
      Memory
    );
    return service;
  }
};
