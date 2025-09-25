/* eslint-disable no-case-declarations */
/* eslint-disable camelcase */
/* eslint-disable no-restricted-syntax */
const { envData } = require('../../../config/config');
const { Notification } = require('../../../models/notificationmodels');
const EmailPart = require('../emailPart');
const { User } = require('../../../models/usermodels');
const {
  Memory,
  Reply,
  Reaction,
  Comment,
} = require('../../../models/memorymodels');
const { encodeSequenceIDToHashID } = require('../../../core/hashidUtils');
const NotificationFlagEnum = require('../../../common/enumerations/NotificationFlagEnum');

const dailyRecapWrapperHTML = require('./html/dailyRecap/dailyRecapWrapperHTML');
const dailyRecapReplySectionHTML = require('./html/dailyRecap/dailyRecapReplySectionHTML');
const dailyRecapCommentSectionHTML = require('./html/dailyRecap/dailyRecapCommentSectionHTML');
const dailyRecapReactionSectionHTML = require('./html/dailyRecap/dailyRecapReactionSectionHTML');
const dailyRecapFooterCountSectionHTML = require('./html/dailyRecap/dailyRecapFooterCountSectionHTML');
const dailyRecapSharedMemorySectionHTML = require('./html/dailyRecap/dailyRecapSharedMemorySectionHTML');
const EmailPartType = require('../../../common/enumerations/EmailPartType');

const {
  USER_SERVICE_API_HOSTNAME,
  MAX_MEMORY_TITLE_CHAR_LIMIT,
  WEBAPP_BASE_URL,
  MAX_MEMORY_DESCRIPTION_CHAR_LIMIT,
} = envData;

class DailyRecapEmailPart extends EmailPart {
  constructor(user) {
    super();
    this.user = user;
  }

  stringTruncate(str, length) {
    const dots = str.length > length ? '...' : '';
    return str.substring(0, length) + dots;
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

  async getMemoryDetailsFromId(memoryID) {
    const memory = await Memory.findOne({
      where: { id: memoryID },
      raw: true,
      attributes: [
        'id',
        ['subject', 'title'],
        ['owner_id', 'ownerID'],
        ['description', 'content'],
      ],
    });
    const memoryImage = this.getImageUrlsFromMemoryContents(
      JSON.parse(memory.content)
    );
    memory.id = encodeSequenceIDToHashID(memory.id);
    memory.authorID = memory.ownerID;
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

  async getUserDetailsFromId(userID) {
    const userData = await User.findOne({
      where: { cognito_uid: userID },
      raw: true,
      attributes: [
        ['cognito_uid', 'userID'],
        ['profile_picture', 'profilePicture'],
        ['first_name', 'firstName'],
        ['last_name', 'lastName'],
      ],
    });
    const user = {
      name: `${userData.firstName} ${userData.lastName}`,
      userID: userData.userID,
      profilePicture: userData.profilePicture.upload
        ? `${USER_SERVICE_API_HOSTNAME}/api/v1/users/profilepicture/${userData.userID}`
        : 'https://mystoriesmatter-prod-public-media.s3.amazonaws.com/email-template-images/placeholder.png',
    };

    return user;
  }

  async getCommentDetailsFromId(commentID) {
    const commentDetails = Comment.findOne({
      where: { id: commentID },
      raw: true,
      attributes: [
        'id',
        ['memory_id', 'memoryID'],
        ['user_id', 'userID'],
        ['comment_text', 'commentText'],
      ],
    });

    return commentDetails;
  }

  async getReplyDetailsFromId(replyID) {
    const replyDetails = Reply.findOne({
      where: { id: replyID },
      raw: true,
      attributes: [
        'id',
        ['comment_id', 'commentID'],
        ['user_id', 'userID'],
        ['reply_text', 'replyText'],
      ],
    });

    return replyDetails;
  }

  async getReactionDetailsFromId(reactionID) {
    const reactionDetails = Reaction.findOne({
      where: { id: reactionID },
      raw: true,
      attributes: [
        'id',
        ['memory_id', 'memoryID'],
        ['user_id', 'userID'],
        ['reaction_type', 'reactionType'],
        ['reaction_emoji', 'reactionEmoji'],
      ],
    });

    return reactionDetails;
  }

  async getUpdatedNotificationSectionForSharedMemory(
    notification,
    memoryDetails = null,
    userDetails = null
  ) {
    const onMemoryDetails =
      memoryDetails ||
      (await this.getMemoryDetailsFromId(notification.on_memory_id));

    const fromUserDetails =
      userDetails ||
      (await this.getUserDetailsFromId(notification.from_user_id));

    let updatedDailyRecapSharedMemorySectionHTML =
      dailyRecapSharedMemorySectionHTML.replaceAll(
        '{{memoryImage}}',
        onMemoryDetails.image
      );
    updatedDailyRecapSharedMemorySectionHTML =
      updatedDailyRecapSharedMemorySectionHTML.replaceAll(
        '{{memoryTitle}}',
        onMemoryDetails.title
      );
    updatedDailyRecapSharedMemorySectionHTML =
      updatedDailyRecapSharedMemorySectionHTML.replaceAll(
        '{{memoryPreview}}',
        onMemoryDetails.content
      );
    updatedDailyRecapSharedMemorySectionHTML =
      updatedDailyRecapSharedMemorySectionHTML.replaceAll(
        '{{appURL}}',
        WEBAPP_BASE_URL
      );
    updatedDailyRecapSharedMemorySectionHTML =
      updatedDailyRecapSharedMemorySectionHTML.replaceAll(
        '{{memoryID}}',
        onMemoryDetails.id
      );
    updatedDailyRecapSharedMemorySectionHTML =
      updatedDailyRecapSharedMemorySectionHTML.replaceAll(
        '{{fromUserName}}',
        fromUserDetails.name
      );

    return updatedDailyRecapSharedMemorySectionHTML;
  }

  async updateNotificationFlagToRead(notificationsSentInMail) {
    const notificationIds = notificationsSentInMail.map((item) => item.id);
    const updatedRows = await Notification.update(
      {
        flag_id: NotificationFlagEnum.Read,
      },
      {
        where: { id: notificationIds },
      }
    );
  }

  async render() {
    const { notifications } = this.user;
    let commentCount = 0;
    let replyCount = 0;
    let reactionCount = 0;
    let sharedMemoriesCount = 0;

    const commentList = [];
    const replyList = [];
    const reactionList = [];
    const sharedMemoriesList = [];
    for (const notification of notifications) {
      const { notification_type_id } = notification;

      switch (notification_type_id) {
        case 5: // Comment on memory
          commentCount += 1;
          commentList.push(notification);
          break;
        case 7: // Reply on comment on user's memory
          replyCount += 1;
          replyList.push(notification);
          break;
        case 8: // Reaction on user's memory
          reactionCount += 1;
          reactionList.push(notification);
          break;
        case 9: // memory shared with user
          sharedMemoriesCount += 1;
          sharedMemoriesList.push(notification);
          break;
        default:
          throw new Error(
            `Unknown notification type : ${notification_type_id}`
          );
      }
    }

    // keep track of which notifications are sent in the mail
    // after sending the mail, update the notification state as read.
    const notificationsSentInMail = [];

    const [latestUnreadNotification] = notifications;
    const { from_user_id, on_memory_id, notification_type_id } =
      latestUnreadNotification;

    // add the latest notification to notificationsSentInMail as we are going to
    // send it in the email
    notificationsSentInMail.push(latestUnreadNotification);

    const fromUserDetails = await this.getUserDetailsFromId(from_user_id);
    const onMemoryDetails = await this.getMemoryDetailsFromId(on_memory_id);

    // prepare the wrapper with memory details
    let updatedDailyRecapWrapperHTML = dailyRecapWrapperHTML;

    let notificationSection = '';

    // prepare the content inside the wrapper based on the notification type
    switch (notification_type_id) {
      case 5: // Comment on memory
        const commentDetails = await this.getCommentDetailsFromId(
          latestUnreadNotification.comment_id
        );
        let updatedCommentSectionHTML = dailyRecapCommentSectionHTML.replaceAll(
          '{{commentorProfilePic}}',
          fromUserDetails.profilePicture
        );
        updatedCommentSectionHTML = updatedCommentSectionHTML.replaceAll(
          '{{commentorName}}',
          fromUserDetails.name
        );
        updatedCommentSectionHTML = updatedCommentSectionHTML.replaceAll(
          '{{commentText}}',
          commentDetails.commentText
        );
        updatedCommentSectionHTML = updatedCommentSectionHTML.replaceAll(
          '{{appURL}}',
          WEBAPP_BASE_URL
        );
        updatedCommentSectionHTML = updatedCommentSectionHTML.replaceAll(
          '{{commentID}}',
          encodeSequenceIDToHashID(commentDetails.id)
        );
        updatedCommentSectionHTML = updatedCommentSectionHTML.replaceAll(
          '{{memoryID}}',
          onMemoryDetails.id
        );
        updatedCommentSectionHTML = updatedCommentSectionHTML.replaceAll(
          '{{memoryImage}}',
          onMemoryDetails.image
        );
        updatedCommentSectionHTML = updatedCommentSectionHTML.replaceAll(
          '{{memoryTitle}}',
          onMemoryDetails.title
        );
        notificationSection = updatedCommentSectionHTML;
        break;
      case 7: // reply on memory
        const replyDetails = await this.getReplyDetailsFromId(
          latestUnreadNotification.reply_id
        );
        let updatedReplySectionHTML = dailyRecapReplySectionHTML.replaceAll(
          `{{replierProfilePic}}`,
          fromUserDetails.profilePicture
        );
        updatedReplySectionHTML = updatedReplySectionHTML.replaceAll(
          `{{replierName}}`,
          fromUserDetails.name
        );
        updatedReplySectionHTML = updatedReplySectionHTML.replaceAll(
          '{{replyText}}',
          replyDetails.replyText
        );
        updatedReplySectionHTML = updatedReplySectionHTML.replaceAll(
          '{{appURL}}',
          WEBAPP_BASE_URL
        );
        updatedReplySectionHTML = updatedReplySectionHTML.replaceAll(
          '{{memoryID}}',
          onMemoryDetails.id
        );
        updatedReplySectionHTML = updatedReplySectionHTML.replaceAll(
          '{{memoryImage}}',
          onMemoryDetails.image
        );
        updatedReplySectionHTML = updatedReplySectionHTML.replaceAll(
          '{{memoryTitle}}',
          onMemoryDetails.title
        );

        notificationSection = updatedReplySectionHTML;

        break;
      case 8: // Reaction on user's memory
        const reactionDetails = await this.getReactionDetailsFromId(
          latestUnreadNotification.reaction_id
        );
        let updatedReactionSectionHTML =
          dailyRecapReactionSectionHTML.replaceAll(
            '{{reactorProfilePicture}}',
            fromUserDetails.profilePicture
          );
        updatedReactionSectionHTML = updatedReactionSectionHTML.replaceAll(
          '{{reactorName}}',
          fromUserDetails.name
        );
        updatedReactionSectionHTML = updatedReactionSectionHTML.replaceAll(
          '{{reactionEmoji}}',
          reactionDetails.reactionEmoji
        );
        updatedReactionSectionHTML = updatedReactionSectionHTML.replaceAll(
          '{{memoryTitle}}',
          onMemoryDetails.title
        );
        notificationSection = updatedReactionSectionHTML;
        break;
      case 9: // memory shared with user
        notificationSection =
          await this.getUpdatedNotificationSectionForSharedMemory(
            latestUnreadNotification,
            onMemoryDetails,
            fromUserDetails
          );
        break;
      default:
        throw new Error(`Unknown notification type}`);
    }

    // Special case:
    // if the latest notification was not of shared memory type
    // but there is a shared memory notification in the notification list
    // append it after the notification text
    if (
      latestUnreadNotification.notification_type_id != 9 &&
      sharedMemoriesCount > 0
    ) {
      const [latestSharedMemoryTypeNotification] = sharedMemoriesList;

      // also add the latest shared memory notification to the
      // notificationsSentInTheMail
      notificationsSentInMail.push(latestSharedMemoryTypeNotification);
      const sharedMemoryNotification =
        await this.getUpdatedNotificationSectionForSharedMemory(
          latestSharedMemoryTypeNotification
        );
      notificationSection = `${notificationSection} ${sharedMemoryNotification}`;

      // decrement the count of sharedMemoriesCount from footer as we are sending it in preview
      sharedMemoriesCount -= 1;
    }

    let notificationCountText = '';
    const totalNotificationCount =
      reactionCount + commentCount + replyCount + sharedMemoriesCount;

    if (reactionCount == 1 && commentCount == 0) {
      notificationCountText = '';
    }

    if (reactionCount > 1 && commentCount == 0) {
      notificationCountText = `You have <span style="font-weight:700">${totalNotificationCount} more unread appreciations</span>.`;
    }

    if (commentCount == 1 && reactionCount == 0) {
      notificationCountText = '';
    }

    if (commentCount > 1 && reactionCount == 0) {
      notificationCountText = `You have <span style="font-weight:700">${totalNotificationCount} more unread comments</span>.`;
    }

    if (commentCount >= 1 && reactionCount >= 1) {
      notificationCountText = `You have <span style="font-weight:700">${totalNotificationCount} more unread comments and appreciations</span>.`;
    }

    const updatedFooterCountSection =
      dailyRecapFooterCountSectionHTML.replaceAll(
        '{{notificationCountText}}',
        notificationCountText
      );
    updatedDailyRecapWrapperHTML = updatedDailyRecapWrapperHTML.replace(
      '{{notificationSection}}',
      notificationSection
    );

    updatedDailyRecapWrapperHTML = updatedDailyRecapWrapperHTML.replace(
      '{{notificationFooterCountSection}}',
      updatedFooterCountSection
    );

    // mark the notification sent in the mail as read
    await this.updateNotificationFlagToRead(notificationsSentInMail);

    return {
      content: updatedDailyRecapWrapperHTML,
      type: EmailPartType.DAILY_SUMMARY_PART,
    };
  }
}

module.exports = DailyRecapEmailPart;
