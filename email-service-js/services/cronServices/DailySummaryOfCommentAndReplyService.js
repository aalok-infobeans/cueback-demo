/* eslint-disable prefer-destructuring */
/* eslint-disable no-param-reassign */
/* eslint-disable no-restricted-syntax */
/* eslint-disable no-await-in-loop */
const { Op } = require('sequelize');
const { Sequelize } = require('sequelize');
const moment = require('moment');
const { User } = require('../../models/usermodels');
const {
  Comment,
  Reply,
  Reaction,
  Memory,
} = require('../../models/memorymodels');
const {
  getAllMemoriesByUserID,
  getAllReplies,
} = require('../../query/rawQuery');
const EmailService = require('../email/SendgridEmailByDynamicTemplate');
const contextLogger = require('../../core/logger');
const Notification = require('../../common/enumerations/Notification');
const { getCachedData } = require('../../core/redisUtils');
const {
  filterUserObjectData,
  mapUserObjectData,
  mapUserConfigData,
} = require('../../core/usersUtils');
const { envData } = require('../../config/config');
const { encodeSequenceIDToHashID } = require('../../core/hashidUtils');

const {
  CACHE_PREFIX,
  COMMENT_FETCH_LIMIT,
  REPLY_FETCH_LIMIT,
  MEMORY_FETCH_LIMIT,
  MAX_MEMORY_DESCRIPTION_CHAR_LIMIT,
  MAX_MEMORY_TITLE_CHAR_LIMIT,
  MAX_COMMENT_DESCRIPTION_CHAR_LIMIT,
  MAX_REPLY_DESCRIPTION_CHAR_LIMIT,
  WEBAPP_BASE_URL,
  MEMORY_ACTIVITY_NOTIFICATION_UNSUBSCRIBE_GROUP,
} = envData;

const redisKeyForUser = `${CACHE_PREFIX}-Users`;

const logger = contextLogger.getContext('', {
  file: 'dailySummaryOfCommentAndReplyService.js',
});

module.exports = class DailySummaryOfCommentAndReplyService {
  constructor(user, emailService, comment, reply, reaction, memory) {
    this.user = user;
    this.emailService = emailService;
    this.comment = comment;
    this.reply = reply;
    this.reaction = reaction;
    this.memory = memory;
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

  getCurrentHalfHourWindow() {
    // Get current time and convert to PST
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
    windowStartDateTime.setMinutes(windowStartDateTime.getMinutes() - 30); // Subtract 30 minutes

    return { windowStartDateTime, windowEndDateTime };
  }

  stringTruncate(str, length) {
    const dots = str.length > length ? '...' : '';
    return str.substring(0, length) + dots;
  }

  extractParagraph(paragraph) {
    const memoryContent = JSON.parse(paragraph);
    if (Object.keys(memoryContent).length === 0) {
      return '';
    }
    const contents = memoryContent.content.content || memoryContent.content;
    let textStr = '';
    if (contents && contents.length) {
      for (let i = 0; i < contents.length; i += 1) {
        if (contents[i].type === 'paragraph') {
          const paraContent = contents[i].content;
          if (paraContent && paraContent.length) {
            for (let j = 0; j < paraContent.length; j += 1) {
              if (paraContent[j].type === 'text') {
                textStr += paraContent[j].text;
              }
            }
          }
        }
      }
      if (textStr.length > 0) {
        return this.stringTruncate(textStr, +MAX_MEMORY_DESCRIPTION_CHAR_LIMIT);
      }
      return '';
    }
    return '';
  }

  async getReactions(memoryID, ownerID, yesterdayDate, memoryTitle) {
    // Get all the comments posted on memory last day
    const reactions = await this.reaction.findAll({
      where: {
        memory_id: memoryID,
        is_deleted: false,
        user_id: { [Op.ne]: ownerID },
        updated_at: {
          [Op.between]: [
            new Date(yesterdayDate),
            new Date(
              new Date(yesterdayDate).setDate(
                new Date(yesterdayDate).getDate() + 1
              )
            ),
          ],
        },
      },
      order: [['updated_at', 'DESC']],
      raw: true,
      attributes: [
        'id',
        ['memory_id', 'memoryID'],
        ['user_id', 'userID'],
        ['reaction_type', 'reactionType'],
        ['reaction_emoji', 'reactionEmoji'],
      ],
    });
    const reactionsWithUserObj = await this.injectUserObjectInReactions(
      reactions,
      memoryTitle
    );
    return reactionsWithUserObj;
  }

  async getComments(memoryID, ownerID, yesterdayDate, headers) {
    // Get all the comments posted on memory last day
    const comments = await this.comment.findAll({
      where: {
        memory_id: memoryID,
        is_deleted: false,
        user_id: { [Op.ne]: ownerID },
        updated_at: {
          [Op.between]: [
            new Date(yesterdayDate),
            new Date(
              new Date(yesterdayDate).setDate(
                new Date(yesterdayDate).getDate() + 1
              )
            ),
          ],
        },
      },
      order: [['updated_at', 'DESC']],
      raw: true,
      attributes: [
        'id',
        ['memory_id', 'memoryID'],
        ['user_id', 'userID'],
        ['comment_text', 'commentText'],
      ],
    });
    const commentsWithUserObj = await this.injectUserObjectInComment(
      comments,
      headers
    );
    return commentsWithUserObj;
  }

  async getOldComments(memoryID, ownerID, yesterdayDate, headers) {
    // Get all the comments posted on memory last day
    const comments = await this.comment.findAll({
      where: {
        memory_id: memoryID,
        is_deleted: false,
        user_id: { [Op.ne]: ownerID },
        updated_at: {
          [Op.lt]: new Date(yesterdayDate),
        },
      },
      order: [['updated_at', 'DESC']],
      raw: true,
      attributes: [
        'id',
        ['memory_id', 'memoryID'],
        ['user_id', 'userID'],
        ['comment_text', 'commentText'],
      ],
    });
    const commentsWithUserObj = await this.injectUserObjectInComment(
      comments,
      headers
    );
    return commentsWithUserObj;
  }

  async getReplies(commentIDs, yesterdayDate, headers) {
    // Get all the replies posted on comments last day
    const replies = await this.reply.findAll({
      where: {
        comment_id: commentIDs,
        is_deleted: false,
        created_at: {
          [Op.between]: [
            new Date(yesterdayDate),
            new Date(
              new Date(yesterdayDate).setDate(
                new Date(yesterdayDate).getDate() + 1
              )
            ),
          ],
        },
      },
      raw: true,
      order: [['updated_at', 'DESC']],
      attributes: [
        'id',
        ['comment_id', 'commentID'],
        ['user_id', 'userID'],
        ['reply_text', 'replyText'],
      ],
    });

    const repliesWithUserObj = await this.injectUserObjectInReply(
      replies,
      headers
    );
    return repliesWithUserObj;
  }

  async getAllMemories(userID) {
    const memories = await getAllMemoriesByUserID(userID);
    return memories;
  }

  async getUserDetails(userID) {
    try {
      const userData = await this.user.findOne({
        where: { cognito_uid: userID },
        raw: true,
        attributes: [
          ['cognito_uid', 'userID'],
          ['profile_picture', 'profilePicture'],
          ['first_name', 'firstName'],
          ['last_name', 'lastName'],
        ],
      });
      return mapUserObjectData(userData);
    } catch (error) {
      this.logger.error('Error occurred in getUserDetails ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async getUserObject(userID) {
    // get author user object from cache
    const authorObject = await getCachedData(`${redisKeyForUser}-${userID}`);
    if (authorObject && authorObject.data.length) {
      const [filterAuthorObj] = filterUserObjectData(authorObject.data);
      return filterAuthorObj;
    }
    const userObject = await this.getUserDetails(userID);
    return userObject;
  }

  async injectUserObjectInMemory(memories) {
    try {
      const memorysWithUserobj = await Promise.all(
        memories.map(async (memory) => {
          const memoryImage = this.getImageUrlsFromMemoryContents(
            JSON.parse(memory.content)
          );
          memory.id = encodeSequenceIDToHashID(memory.id);
          memory.author = await this.getUserObject(memory.ownerID);
          memory.content = this.extractParagraph(memory.content);
          memory.image =
            memoryImage && memoryImage.length
              ? memoryImage[0]
              : 'https://mystoriesmatter-prod-public-media.s3.amazonaws.com/email-template-images/placeholder.png';
          memory.title = this.stringTruncate(
            memory.title,
            +MAX_MEMORY_TITLE_CHAR_LIMIT
          );

          return memory;
        })
      );
      return memorysWithUserobj;
    } catch (error) {
      this.logger.error('Error occurred in injectUserObjectInMemory ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async injectUserObjectInReactions(reactions, memoryTitle) {
    try {
      const reactionsWithUserobj = await Promise.all(
        reactions.map(async (reaction) => {
          reaction.seqid = reaction.id;
          reaction.id = encodeSequenceIDToHashID(reaction.id);
          reaction.memoryID = encodeSequenceIDToHashID(reaction.memoryID);
          reaction.author = await this.getUserObject(reaction.userID);
          reaction.memoryTitle = memoryTitle;
          return reaction;
        })
      );
      return reactionsWithUserobj;
    } catch (error) {
      this.logger.error('Error occurred in injectUserObjectInReactions ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async injectUserObjectInComment(comments) {
    try {
      const commentsWithUserobj = await Promise.all(
        comments.map(async (comment) => {
          comment.seqid = comment.id;
          comment.id = encodeSequenceIDToHashID(comment.id);
          comment.memoryID = encodeSequenceIDToHashID(comment.memoryID);
          comment.author = await this.getUserObject(comment.userID);
          comment.commentText = this.stringTruncate(
            comment.commentText,
            +MAX_COMMENT_DESCRIPTION_CHAR_LIMIT
          );
          return comment;
        })
      );
      return commentsWithUserobj;
    } catch (error) {
      this.logger.error('Error occurred in injectUserObjectInComment ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async injectUserObjectInReply(replies) {
    try {
      const repliesWithUserobj = await Promise.all(
        replies.map(async (reply) => {
          reply.author = await this.getUserObject(reply.userID);
          reply.replyText = this.stringTruncate(
            reply.replyText,
            +MAX_REPLY_DESCRIPTION_CHAR_LIMIT
          );
          return reply;
        })
      );
      return repliesWithUserobj;
    } catch (error) {
      this.logger.error('Error occurred in injectUserObjectInReply ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async prepareObject(memory) {
    try {
      const memoryImage = this.getImageUrlsFromMemoryContents(
        JSON.parse(memory.content)
      );
      const memoryData = {
        id: encodeSequenceIDToHashID(memory.id),
        title: this.stringTruncate(memory.title, +MAX_MEMORY_TITLE_CHAR_LIMIT),
        content: this.extractParagraph(memory.content),
        ownerID: memory.ownerID,
        commentsAndReplies: [
          {
            id: encodeSequenceIDToHashID(memory.commentID),
            memoryID: encodeSequenceIDToHashID(memory.memoryID),
            userID: memory.cuserID,
            commentText: this.stringTruncate(
              memory.commentText,
              +MAX_COMMENT_DESCRIPTION_CHAR_LIMIT
            ),
            seqid: memory.commentID,
            author: await this.getUserObject(memory.cuserID),
            replies: [
              {
                id: encodeSequenceIDToHashID(memory.replyID),
                userID: memory.ruserID,
                replyText: this.stringTruncate(
                  memory.replyText,
                  +MAX_REPLY_DESCRIPTION_CHAR_LIMIT
                ),
                seqid: memory.replyID,
                author: await this.getUserObject(memory.ruserID),
              },
            ],
            showReplyOnComment: true,
          },
        ],
        author: await this.getUserObject(memory.ownerID),
        image:
          memoryImage && memoryImage.length
            ? memoryImage[0]
            : 'https://mystoriesmatter-prod-public-media.s3.amazonaws.com/email-template-images/placeholder.png',
      };

      return memoryData;
    } catch (error) {
      this.logger.error('Error occurred in prepareObject ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async getRepliesSummary(uid) {
    const dailySummary = [];
    // Get all the replies on the comments done by user on some one other's memory
    const records = await getAllReplies(uid);
    if (!records && !records.length) {
      return {
        data: { countObj: { totalCommentCount: 0 } },
      };
    }

    const replyCount = records.length;

    for (const record of records) {
      const memory = await this.prepareObject(record);
      dailySummary.push(memory);
    }
    let showCountSection = false;
    if (replyCount > 1) {
      showCountSection = true;
    }

    const countObj = {
      totalCommentCount: replyCount,
      totalReplyCount: replyCount,
      showCountSection,
    };

    const dailyNotificationSummary = dailySummary.slice(0, +MEMORY_FETCH_LIMIT);

    return {
      data: { dailyNotificationSummary, countObj },
      msgCode: 'DATA_FETCHED',
    };
  }

  async getDailySummary(uid) {
    let commentCount = 0;
    let replyCount = 0;
    let reactionCount = 0;
    const dailySummary = [];
    let comments = [];
    let reactions = [];
    let isOnlySingleReation = false;
    let isMultipleReation = false;
    let isOnlySingleComment = false;
    let isMultipleComment = false;
    let isCommentAndReaction = false;
    // Get all the published memories of user
    const memories = await this.getAllMemories(uid);
    if (!memories && !memories.length) {
      return {
        data: { countObj: { totalCommentCount: 0 } },
      };
    }
    const startOfDay = moment().startOf('day');
    const currentDateTime = new Date(startOfDay);

    const yesterdayDate = currentDateTime.setDate(
      currentDateTime.getDate() - 1
    );
    for (const memory of memories) {
      let showReplyOnComment = false;
      // Get last date comment of the memory
      comments = await this.getComments(
        memory.id,
        memory.ownerID,
        yesterdayDate
      );
      // Get last date reactions on the memory
      reactions = await this.getReactions(
        memory.id,
        memory.ownerID,
        yesterdayDate,
        memory.title
      );
      memory.reactions = reactions.slice(0, +COMMENT_FETCH_LIMIT);
      if (reactions && reactions.length) {
        reactionCount += reactions.length;
      }
      if (comments && comments.length) {
        commentCount += comments.length;
        const commentIDs = comments.map((comment) => comment.seqid);
        // Get last date replies on the comments
        const replies = await this.getReplies(commentIDs, yesterdayDate);
        if (replies && replies.length) {
          replyCount += replies.length;
        }
        const commentsAndReplies = comments.map((comment) => {
          const allRepliesOnComment = replies.filter(
            (reply) => reply.comment_id == comment.id
          );
          comment.replies = allRepliesOnComment.slice(0, +REPLY_FETCH_LIMIT);
          if (allRepliesOnComment.length > 0) {
            showReplyOnComment = true;
          }
          comment.showReplyOnComment = showReplyOnComment;
          //  comment.isOldComment = isOldComment;
          return comment;
        });
        memory.commentsAndReplies = commentsAndReplies.slice(
          0,
          +COMMENT_FETCH_LIMIT
        );
        dailySummary.push(memory);
      } else {
        // get old comments of memory to see if any latest replies exists on them
        comments = await this.getOldComments(
          memory.id,
          memory.ownerID,
          yesterdayDate
        );
        if (comments && comments.length) {
          const commentIDs = comments.map((comment) => comment.seqid);
          // Get last date replies on the comments
          const replies = await this.getReplies(commentIDs, yesterdayDate);
          if (replies && replies.length) {
            replyCount += replies.length;
          }
          const commentsAndReplies = comments.map((comment) => {
            const allRepliesOnComment = replies.filter(
              (reply) => reply.comment_id == comment.id
            );
            comment.replies = allRepliesOnComment.slice(0, +REPLY_FETCH_LIMIT);
            if (allRepliesOnComment.length > 0) {
              showReplyOnComment = true;
            }
            comment.showReplyOnComment = showReplyOnComment;
            return comment;
          });
          // only send comments who has replies
          const commentsReplies = commentsAndReplies.filter(
            (comment) => comment.replies.length > 0
          );
          memory.commentsAndReplies = commentsReplies.slice(
            0,
            +COMMENT_FETCH_LIMIT
          );
          dailySummary.push(memory);
        }
      }
    }
    const totalNotificationCount = commentCount + replyCount + reactionCount;
    // TO Do
    // Count of just those replies to comments made by author on someone else's memory.
    let showCountSection = false;
    let showHeading = '';
    let showFooterCount = '';
    if (reactionCount == 1 && commentCount == 0) {
      showCountSection = false;
      isOnlySingleReation = true;
      showHeading = `You have a new unread appreciation`;
      showFooterCount = '';
    }

    if (reactionCount > 1 && commentCount == 0) {
      showCountSection = true;
      isMultipleReation = true;
      showHeading = `You have new unread appreciations`;
      showFooterCount = `You have <span style="font-weight:700">${totalNotificationCount} more unread appreciations</span>.`;
    }

    if (commentCount == 1 && reactionCount == 0) {
      showCountSection = false;
      isOnlySingleComment = true;
      showHeading = `You have a new unread comment`;
      showFooterCount = '';
    }

    if (commentCount > 1 && reactionCount == 0) {
      showCountSection = true;
      isMultipleComment = true;
      showHeading = `You have new unread comments`;
      showFooterCount = `You have <span style="font-weight:700">${totalNotificationCount} more unread comments</span>.`;
    }

    if (commentCount >= 1 && reactionCount >= 1) {
      showCountSection = true;
      isCommentAndReaction = true;
      showHeading = `You have new unread comments and appreciations`;
      showFooterCount = `You have <span style="font-weight:700">${totalNotificationCount} more unread comments and appreciations</span>.`;
    }

    const countObj = {
      totalNotificationCount,
      showCountSection,
      isOnlySingleReation,
      isMultipleReation,
      isOnlySingleComment,
      isMultipleComment,
      isCommentAndReaction,
      showHeading,
      showFooterCount,
    };

    const userDailySummary = await this.injectUserObjectInMemory(dailySummary);
    const dailyNotificationSummary = userDailySummary.slice(
      0,
      +MEMORY_FETCH_LIMIT
    );

    return {
      data: { dailyNotificationSummary, countObj },
      msgCode: 'DATA_FETCHED',
    };
  }

  async getUsersForLastHalfHour(windowStartDateTime, windowEndDateTime) {
    const users = await this.user.findAll({
      where: {
        last_active_time: {
          [Op.gte]: windowStartDateTime,
          [Op.lte]: windowEndDateTime,
        },
        [Op.and]: [
          Sequelize.literal(
            `JSON_EXTRACT(JSON_UNQUOTE(config), '$.memoryActivity') = true OR JSON_EXTRACT(JSON_UNQUOTE(config), '$.memoryActivity') is null`
          ),
        ],
      },
      raw: true,
      logging: true,
      attributes: ['cognito_uid', 'primary_email', 'first_name', 'last_name'],
    });
    return users;
  }

  async sendEmail(
    templateID,
    groupID,
    firstName,
    lastName,
    primaryEmail,
    dailysummary
  ) {
    try {
      const emailTemplateInfo = {
        data: {
          firstName,
          lastName,
          userEmail: primaryEmail,
          dailysummary,
          appURL: WEBAPP_BASE_URL,
        },
        templateID,
        groupID,
        previewText: 'New notifications',
      };
      // console.log('emailTemplateInfo', emailTemplateInfo);
      await this.emailService.sendMailWithDynamicTemplate(
        null,
        primaryEmail,
        'You have new unread notifications', // instead of this subject line, sendgrid template subject line is in use.
        emailTemplateInfo
      );
    } catch (error) {
      logger.error('Error occurred in the sendEmail of Feedback Email ::');
      logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    try {
      // step 1.
      // fetch all the user for half hr duration
      const { windowStartDateTime, windowEndDateTime } =
        this.getCurrentHalfHourWindow();
      const users = await this.getUsersForLastHalfHour(
        windowStartDateTime,
        windowEndDateTime
      );
      // step 2.
      // For each user get daily summary of comment and reply
      // Loop through all  users and send them daily summary email
      logger.info(`${users.length} user found for the last half hour request`);
      if (users && users.length) {
        for (const user of users) {
          const userConfigData = mapUserConfigData(user);
          const { firstName, lastName, email } = userConfigData;
          const emailTemplateID = Notification.DailyNotificationSummary;
          const groupID = +MEMORY_ACTIVITY_NOTIFICATION_UNSUBSCRIBE_GROUP;
          try {
            // Notify user for received comments on his memories
            const dailysummary = await this.getDailySummary(user.cognito_uid);
            // console.log('dailysummary', dailysummary);
            // console.dir(dailysummary.data, { depth: null });
            if (
              dailysummary &&
              dailysummary.data.countObj.totalNotificationCount > 0
            ) {
              await this.sendEmail(
                emailTemplateID,
                groupID,
                firstName,
                lastName,
                email,
                dailysummary.data
              );
            } else {
              // Notify user for received replies on the comments done on the others memory
              const dailysummary2 = await this.getRepliesSummary(
                user.cognito_uid
              );
              if (
                dailysummary2 &&
                dailysummary2.data.countObj.totalCommentCount > 0
              ) {
                await this.sendEmail(
                  emailTemplateID,
                  groupID,
                  firstName,
                  lastName,
                  email,
                  dailysummary2.data
                );
              } else {
                logger.info(`No new notification found`);
              }
            }
          } catch (error) {
            logger.error(error.stack);
          }
        }
      } else {
        logger.info('No user found for the last half hour request');
      }
    } catch (error) {
      logger.error(' Error occurred in the execute ::');
      logger.error(error.stack);
      throw error;
    }
  }

  static create() {
    const service = new DailySummaryOfCommentAndReplyService(
      User,
      new EmailService(),
      Comment,
      Reply,
      Reaction,
      Memory
    );
    return service;
  }
};
