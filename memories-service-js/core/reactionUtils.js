const { encodeSequenceIDToHashID } = require('./hashidUtils');
const AppType = require('../common/enumerations/AppType');
const Platform = require('../common/enumerations/PlatformType');
const { Memory } = require('../models');
const NotificationTypeEnum = require('../common/enumerations/NotificationTypeEnum');
const { callNotificationService } = require('./serviceCallUtils');
const { envData } = require('../config/config');

const { INTERNAL_CALL_USERNAME, INTERNAL_CALL_PASSWORD } = envData;
const internalCallRequestHeader = {
  username: INTERNAL_CALL_USERNAME,
  password: INTERNAL_CALL_PASSWORD,
  apptype: AppType.MicroService,
  platform: Platform.Other,
};
const mapReactionDbResponseData = (resultData) => {
  const reactionData = {
    associatedMemoryID: resultData.memory_id,
  };
  return reactionData;
};

const sendReactionNotificationToMemoryAuthor = async (
  memoryData,
  reactionData
) => {
  const { reactionID, reactionEmoji, userID } = reactionData;

  if (memoryData.owner_id !== userID) {
    const notificationData = {
      fromUserId: userID,
      toUserId: memoryData.owner_id,
      notificationType: NotificationTypeEnum.ReactionOnMemoryAuthor,
      memoryID: encodeSequenceIDToHashID(memoryData.id),
      reactionID,
      data: {
        memoryTitle: memoryData.subject,
        reactionEmoji,
      },
    };

    const requestParams = {
      endPoint: '/v1/notifications',
      headers: internalCallRequestHeader,
      methodName: 'POST',
      requestBody: notificationData,
    };

    return callNotificationService(requestParams);
  }
  return null;
};

const deleteNotificationOnDeleteReaction = async (reactionID) => {
  const requestParams = {
    endPoint: '/v1/notifications',
    headers: internalCallRequestHeader,
    methodName: 'DELETE',
    requestBody: { reactionID },
  };
  return callNotificationService(requestParams);
};

module.exports = {
  mapReactionDbResponseData,
  sendReactionNotificationToMemoryAuthor,
  deleteNotificationOnDeleteReaction,
};
