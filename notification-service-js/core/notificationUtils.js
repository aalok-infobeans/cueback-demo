/* eslint-disable no-shadow */
const {
  encodeSequenceIDToHashID,
  decodeHashIDToSequenceID,
  decodeHashIDToSequenceIDNumber,
} = require('./hashidUtils');
const { getCachedData } = require('./redisUtils');

const { callUserService, callMemoryService } = require('./serviceCallUtils');
const NotificationFlagEnum = require('../common/enumerations/NotificationFlagEnum');

const contextLogger = require('./logger');
const { envData } = require('../config/config');

const { CACHE_PREFIX } = envData;

const redisKey = `${CACHE_PREFIX}-Memories`;
const redisKeyForTimelineMemoryID = `${CACHE_PREFIX}-Timeline-Memories`;
const redisKeyForUser = `${CACHE_PREFIX}-Users`;
const redisKeyForPrompt = `${CACHE_PREFIX}-Prompts`;

const logger = contextLogger.getContext('', {
  file: 'serviceCallUtils.js',
});

/* eslint-disable camelcase */

const mapPostNotificationResponseData = (responseData) => {
  const { from_user_id, to_user_id, created_at, updated_at } = responseData;
  const mappedData = {
    toUser: to_user_id,
    fromUser: from_user_id,
    createdAt: created_at,
    updatedAt: updated_at,
  };
  return mappedData;
};

const mapFriendRequestToDbData = (body) => {
  const { notificationType, fromUserId, toUserId } = body;
  return {
    notification_type_id: notificationType,
    from_user_id: fromUserId,
    to_user_id: toUserId,
    mail_status: false, // mail status is false for friend request
    flag_id: NotificationFlagEnum.Unsent, // flag_id is unsent for new notification
  };
};

const mapCommentReplyToDbData = (body) => {
  const {
    notificationType,
    fromUserId,
    toUserId,
    memoryID,
    commentID,
    replyID,
    data,
  } = body;
  return {
    notification_type_id: notificationType,
    from_user_id: fromUserId,
    to_user_id: toUserId,
    mail_status: false,
    flag_id: NotificationFlagEnum.Unsent,
    memory_id: memoryID ? decodeHashIDToSequenceID(memoryID)[0] : null,
    comment_id: commentID ? decodeHashIDToSequenceID(commentID)[0] : null,
    reply_id: replyID ? decodeHashIDToSequenceID(replyID)[0] : null,
    data,
  };
};

const mapReactionToDbData = (body) => {
  const { notificationType, fromUserId, toUserId, memoryID, reactionID, data } =
    body;
  return {
    notification_type_id: notificationType,
    from_user_id: fromUserId,
    to_user_id: toUserId,
    mail_status: false,
    reaction_id: decodeHashIDToSequenceIDNumber(reactionID),
    flag_id: NotificationFlagEnum.Unsent,
    memory_id: memoryID ? decodeHashIDToSequenceIDNumber(memoryID) : null,
    data,
  };
};

const mapMemoryShareNotificationToDbData = (body) => {
  const { notificationType, fromUserId, toUserId, memoryID, data } = body;
  return {
    notification_type_id: notificationType,
    from_user_id: fromUserId,
    to_user_id: toUserId,
    flag_id: NotificationFlagEnum.Unsent,
    memory_id: memoryID ? decodeHashIDToSequenceIDNumber(memoryID) : null,
    data,
  };
};

async function mapGetNotificationsResponseData(responseData) {
  let { id, fromUser } = responseData;

  const {
    template,
    notification_type_id,
    flag_id,
    created_at,
    updated_at,
    memory_id,
    comment_id,
    reply_id,
    previewImage,
  } = responseData;

  id = Array.isArray(id) ? id : [id];
  fromUser = Array.isArray(fromUser) ? fromUser : [fromUser];

  const mappedIds = id.map((idx) => {
    return encodeSequenceIDToHashID(idx);
  });

  const mappedData = {
    notificationType: notification_type_id,
    notificationFlagId: flag_id,
    id: mappedIds, // ids as an array
    notificationText: template,
    fromUser, // fromUser as an array
    createdAt: created_at,
    updatedAt: updated_at,
    previewImage,
  };

  // these ids will be needed for CTA button on notifications for comments and replies.
  // We will only send them if they were present in the notification data.
  if (memory_id) {
    mappedData.memoryID = encodeSequenceIDToHashID(memory_id);
  }
  if (comment_id) {
    mappedData.commentID = encodeSequenceIDToHashID(comment_id);
  }
  if (reply_id) {
    mappedData.replyID = encodeSequenceIDToHashID(reply_id);
  }
  return mappedData;
}

async function fillCommentReplyData(
  notificationData,
  memoryResponseMap,
  userResponseMap
) {
  // notifications for comments and replies have similar format.
  // they might have reply_id, comment_id or memory_id
  // we can use the same method to fill data for all 3 types.
  const responseData = notificationData;
  // fill the from user data
  const fromUserData = userResponseMap.get(notificationData.from_user_id);
  if (fromUserData) {
    const { bio, roleID, ...rest } = fromUserData;
    responseData.fromUser = rest; // skip bio and roleID as FE doesn't need it
  } else {
    logger.info('Invalid value for fromUserID, cannot find user details');
    throw new Error(
      `Cannot find user details for fromUserID: ${
        notificationData.from_user_id
      }, user service returned ${JSON.stringify(fromUserData)}`
    );
  }
  const { memoryTitle, commentText, replyText } = notificationData.data;
  responseData.template = notificationData.NotificationType.template
    .replace('{memory_title}', memoryTitle)
    .replace('{comment_text}', commentText)
    .replace('{reply_text}', replyText);
  const memoryImage = memoryResponseMap.get(responseData.memory_id);
  if (memoryImage && memoryImage.previewImage)
    responseData.previewImage = memoryImage.previewImage;
  else {
    responseData.previewImage = '';
  }
  return responseData;
}

async function fillFriendRequestData(notificationData, userResponseMap) {
  const responseData = notificationData;
  const fromUserData = userResponseMap.get(notificationData.from_user_id);
  if (fromUserData) {
    const { bio, roleID, ...rest } = fromUserData;
    responseData.fromUser = rest; // skip bio and roleID as FE doesn't need it
  }

  const fullName = `${responseData.fromUser.name.first} ${responseData.fromUser.name.last}`;

  responseData.template = notificationData.NotificationType.template.replace(
    '{fromUser}',
    fullName
  );

  return responseData;
}

async function fillSharedMemoryData(
  notificationData,
  userResponseMap,
  memoryResponseMap
) {
  const responseData = notificationData;
  // fill the from user data
  const fromUserData = userResponseMap.get(notificationData.from_user_id);
  if (fromUserData) {
    const { bio, roleID, ...rest } = fromUserData;
    responseData.fromUser = rest;
  } else {
    logger.info('Invalid value for fromUserID, cannot find user details');
    throw new Error(
      `Cannot find user details for fromUserID: ${
        notificationData.from_user_id
      }, user service returned ${JSON.stringify(fromUserData)}`
    );
  }
  const { memoryTitle } = notificationData.data;
  responseData.template = notificationData.NotificationType.template
    .replace('{memory_title}', memoryTitle)
    .replace(
      '{from_user_name}',
      `${fromUserData.name.first} ${fromUserData.name.last}`
    );
  const memoryImage = memoryResponseMap.get(responseData.memory_id);
  if (memoryImage && memoryImage.previewImage)
    responseData.previewImage = memoryImage.previewImage;
  else {
    responseData.previewImage = '';
  }
  return responseData;
}

async function getAllUserDetails(headersObj, userIDsArray) {
  const usersToFetchFromUserService = [];
  const result = [];
  // Check each user ID in the cache
  await Promise.all(
    userIDsArray.map(async (userID) => {
      const cacheKey = `${redisKeyForUser}-${userID}`;
      const cachedUser = await getCachedData(cacheKey);

      if (cachedUser && cachedUser.data.length) {
        // User found in cache, add to result
        const { bio, name, profilePicture, roleID, userID } =
          cachedUser.data[0];
        const limitedUserObj = { bio, name, profilePicture, roleID, userID };
        result.push(limitedUserObj);
      } else {
        // User not found in cache, add to list to fetch from service
        usersToFetchFromUserService.push(userID);
      }
    })
  );

  if (usersToFetchFromUserService.length > 0) {
    const headers = headersObj;
    delete headers['content-length'];
    const getUserEndPoint = '/v1/users/userbyid/';
    try {
      const userResponse = await callUserService({
        endPoint: `${getUserEndPoint}${userIDsArray.join(',')}`,
        headers: headersObj,
      });
      userResponse.data.forEach((user) => {
        result.push(user);
      });
    } catch (error) {
      logger.error(
        'Error occurred in getAllUserDetails during User Service call ::'
      );
      logger.error(error.stack);
      throw error;
    }
  }

  return result;
}

async function getAllMemoryPreviewImage(headersObj, memoryIDsArray) {
  const headers = headersObj;
  delete headers['content-length'];
  const getUserEndPoint = '/v1/search/memorybyid/';
  try {
    const memoryResponse = await callMemoryService({
      endPoint: `${getUserEndPoint}${memoryIDsArray.join(',')}`,
      headers: headersObj,
    });
    return memoryResponse;
  } catch (error) {
    logger.error(
      'Error occurred in getAllMemoryPreviewImage during User Service call ::'
    );
    logger.error(error.stack);
    throw error;
  }
}

module.exports = {
  mapPostNotificationResponseData,
  mapGetNotificationsResponseData,
  mapFriendRequestToDbData,
  mapCommentReplyToDbData,
  mapReactionToDbData,
  fillFriendRequestData,
  fillCommentReplyData,
  getAllUserDetails,
  getAllMemoryPreviewImage,
  mapMemoryShareNotificationToDbData,
  fillSharedMemoryData,
};
