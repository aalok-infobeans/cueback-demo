/* eslint-disable camelcase */
const { Sequelize } = require('sequelize');
const {
  encodeSequenceIDToHashID,
  decodeHashIDToSequenceID,
} = require('./hashidUtils');
const AppType = require('../common/enumerations/AppType');
const Platform = require('../common/enumerations/PlatformType');
const NotificationTypeEnum = require('../common/enumerations/NotificationTypeEnum');
const { Memory, Comment } = require('../models');
const { envData } = require('../config/config');
const contextLogger = require('./logger');

const logger = contextLogger.getContext('', {
  file: 'serviceCallUtils.js',
});

const { INTERNAL_CALL_USERNAME, INTERNAL_CALL_PASSWORD } = envData;
const { callNotificationService } = require('./serviceCallUtils');

const internalCallRequestHeader = {
  username: INTERNAL_CALL_USERNAME,
  password: INTERNAL_CALL_PASSWORD,
  apptype: AppType.MicroService,
  platform: Platform.Other,
};

const mapData = (body, userID) => {
  const { memoryID, text } = body;
  return {
    memory_id: decodeHashIDToSequenceID(memoryID),
    comment_text: text,
    user_id: userID,
    is_deleted: false,
  };
};

const mapReactionData = (body, userID) => {
  const {
    commentID,
    replyID,
    memoryID,
    reactionType = 'reactionType',
    reactionEmoji,
  } = body;

  // Ensure only one of commentId, replyId, or memoryId is present in the payload
  const hasMultipleIds =
    [commentID, replyID, memoryID].filter(Boolean).length > 1;
  if (hasMultipleIds) {
    throw new Error(
      'Invalid request data: only one of commentId, replyId, or memoryId should be present'
    );
  }

  const mappedData = {
    comment_id: commentID ? decodeHashIDToSequenceID(commentID) : null,
    reply_id: replyID ? decodeHashIDToSequenceID(replyID) : null,
    memory_id: memoryID ? decodeHashIDToSequenceID(memoryID) : null,
    user_id: userID,
    reaction_emoji: reactionEmoji,
    reaction_type: reactionType, // This is a dummy value, UI is not using this field currently
  };
  return mappedData;
};

const mapReplyData = (body, userID) => {
  const { commentID, text } = body;
  return {
    comment_id: decodeHashIDToSequenceID(commentID),
    reply_text: text,
    user_id: userID,
    is_deleted: false,
  };
};

const mapResponseData = (responseData) => {
  const { id, comment_text, user_id, is_deleted, created_at, updated_at } =
    responseData;

  const mappedData = {
    commentID: encodeSequenceIDToHashID(id),
    text: comment_text,
    userID: user_id,
    isDeleted: is_deleted,
    createdAt: created_at,
    updatedAt: updated_at,
  };
  return mappedData;
};

const mapReplyResponseData = (responseData) => {
  const { id, user_id, reply_text, is_deleted, created_at, updated_at } =
    responseData;

  return {
    replyID: encodeSequenceIDToHashID(id),
    text: reply_text,
    isDeleted: is_deleted,
    userID: user_id,
    createdAt: created_at,
    updatedAt: updated_at,
  };
};

const mapReactionResponseData = (reactionData) => {
  const {
    id,
    comment_id,
    reply_id,
    memory_id,
    user_id,
    reaction_emoji,
    created_at,
    updated_at,
  } = reactionData;

  const mappedData = {
    reactionID: encodeSequenceIDToHashID(id),
    userID: user_id,
    reactionEmoji: reaction_emoji,
    createdAt: created_at,
    updatedAt: updated_at,
  };

  if (comment_id) {
    mappedData.commentID = encodeSequenceIDToHashID(comment_id);
  } else if (reply_id) {
    mappedData.replyID = encodeSequenceIDToHashID(reply_id);
  } else if (memory_id) {
    mappedData.memoryID = encodeSequenceIDToHashID(memory_id);
  }

  return mappedData;
};

const mapThreadedReactionResponseData = (reactions) => {
  const reactionCounts = {};
  reactions.forEach((reaction) => {
    const type = reaction.reaction_type;
    if (type in reactionCounts) {
      reactionCounts[type] += 1;
    } else {
      reactionCounts[type] = 1;
    }
  });
  return reactionCounts;
};

const mapReactionDbResponseData = (userData, item) => {
  const reactionData = {
    reactionID: encodeSequenceIDToHashID(item.id),
    memoryID: encodeSequenceIDToHashID(item.memory_id),
    user: userData || {},
    reactionEmoji: item.reaction_emoji,
    createdAt: item.created_at || null,
    updatedAt: item.updated_at || null,
  };
  return reactionData;
};

const mapCommentReplyDbResponseData = (resultData) => {
  const commentData = {
    associatedMemoryID: resultData.memory_id,
    associatedCommentID: resultData['Replies.comment_id'],
    replyAuthor: resultData['Replies.user_id'],
  };
  return commentData;
};

const mapReactionUserDbResponseData = (
  userData,
  item,
  idName,
  propertyName
) => {
  const reactionUserData = {
    reactionID: encodeSequenceIDToHashID(item.id),
    user: userData || {},
    reactionEmoji: item.reaction_emoji,
    [propertyName]: encodeSequenceIDToHashID(item[idName]),
    createdAt: item.created_at || null,
    updatedAt: item.updated_at || null,
  };
  return reactionUserData;
};

const mapCommentReactionUserDbResponseData = (userData, item) => {
  return mapReactionUserDbResponseData(
    userData,
    item,
    'comment_id',
    'commentID'
  );
};

const mapReplyReactionUserDbResponseData = (userData, item) => {
  return mapReactionUserDbResponseData(userData, item, 'reply_id', 'replyID');
};

const commentMappedData = (response) => {
  const commentUserDetail = response.data.map((item) => ({
    name: `${item.name.first} ${item.name.last}`,
    userID: item.userID,
    profilePicture: item.profilePicture,
  }));

  return commentUserDetail[0];
};
const replyMappedData = (response) => {
  const replyUserDetail = response.data.map((item) => ({
    name: `${item.name.first} ${item.name.last}`,
    userID: item.userID,
    profilePicture: item.profilePicture,
  }));
  return replyUserDetail[0];
};

const mapCommentDbResponseData = (resultData) => {
  const commentData = {
    associatedCommentID: resultData.id,
    associatedMemoryID: resultData.memory_id,
    commentAuthorID: resultData.user_id,
  };
  return commentData;
};

const commentCountForMemory = async (memoryID) => {
  const result = await Comment.count({
    where: {
      memory_id: memoryID,
      is_deleted: false,
    },
    order: [['id', 'DESC']],
  });
  return result;
};

const commentCountForMultipleMemories = async (memoryIDs) => {
  const comments = await Comment.findAll({
    attributes: [
      'memory_id',
      [Sequelize.fn('COUNT', Sequelize.col('memory_id')), 'count'],
    ],
    where: {
      memory_id: {
        [Sequelize.Op.in]: memoryIDs,
      },
      is_deleted: false,
    },
    group: ['memory_id'],
    raw: true,
  });

  const commentCounts = {};
  comments.forEach((comment) => {
    commentCounts[comment.memory_id] = comment.count;
  });

  return commentCounts;
};

const sendCommentNotificationToMemoryAuthor = async (memoryID, commentData) => {
  const { commentID, text, userID } = commentData;
  // get memory title, memory author from memory table
  const memoryData = await Memory.findByPk(memoryID);

  // check if the memory owner and comment author is the same person
  if (memoryData.owner_id !== userID) {
    // post the comment by calling notification service
    const notificationData = {
      fromUserId: userID,
      toUserId: memoryData.owner_id,
      notificationType: NotificationTypeEnum.CommentOnMemoryAuthor,
      memoryID: encodeSequenceIDToHashID(memoryID),
      commentID,
      data: {
        memoryTitle: memoryData.subject,
        commentText: text,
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
};

const sendReplyNotificationToCommentAuthorAndMemoryAuthor = async (
  commentID,
  replyData
) => {
  // using same method to handle both cases as it would save DB calls
  // 1. send notification of reply to the comment author
  // 2. send notification of reply to the memory author
  // in both cases we need to make sure if the reply author is not the same person as the comment author or memory author'
  // in second case we also need to make sure if the comment author is not the same person as the memory author
  const { replyID, text, userID } = replyData;
  const commentData = await Comment.findByPk(commentID);
  const memoryData = await Memory.findByPk(commentData.memory_id);
  const promises = [];

  // STEP 1: send notification to comment author
  // check if the comment owner and reply author is the same person
  if (commentData.user_id !== userID) {
    const notificationData = {
      fromUserId: userID,
      toUserId: commentData.user_id,
      notificationType: NotificationTypeEnum.ReplyOnCommentAuthor,
      memoryID: encodeSequenceIDToHashID(commentData.memory_id),
      commentID: encodeSequenceIDToHashID(commentID),
      replyID,
      data: {
        memoryTitle: memoryData.subject,
        replyText: text,
      },
    };

    const requestParams = {
      endPoint: '/v1/notifications',
      headers: internalCallRequestHeader,
      methodName: 'POST',
      requestBody: notificationData,
    };

    const promise1 = callNotificationService(requestParams);

    promises.push({
      promise1,
      context: { type: 'ReplyOnCommentAuthor', replyID },
    });
  }

  // STEP 2: send notification to memory author
  // check if the memory owner and reply author is the same person
  // also check if the comment (which was replied to) owner and memory owner is the same person (in that case we don't need to send notification to memory owner)
  if (
    memoryData.owner_id !== userID &&
    commentData.user_id !== memoryData.owner_id
  ) {
    const notificationData = {
      fromUserId: userID,
      toUserId: memoryData.owner_id,
      notificationType: NotificationTypeEnum.ReplyOnCommentMemoryAuthor,
      memoryID: encodeSequenceIDToHashID(memoryData.id),
      commentID: encodeSequenceIDToHashID(commentID),
      replyID,
      data: {
        memoryTitle: memoryData.subject,
        replyText: text,
      },
    };

    const requestParams = {
      endPoint: '/v1/notifications',
      headers: internalCallRequestHeader,
      methodName: 'POST',
      requestBody: notificationData,
    };

    const promise2 = callNotificationService(requestParams);
    promises.push({
      promise2,
      context: { type: 'ReplyOnCommentMemoryAuthor', replyID },
    });
  }

  const results = await Promise.allSettled(promises.map((p) => p.promise));

  results.forEach((result, index) => {
    const { type, id } = promises[index].context;
    if (result.status === 'rejected') {
      logger.error(
        `Error posting notification of type: ${type} of reply ID: ${id}:`,
        result.reason
      );
    }
  });
};

module.exports = {
  mapData,
  mapResponseData,
  mapReplyData,
  mapReplyResponseData,
  mapReactionData,
  mapReactionResponseData,
  mapThreadedReactionResponseData,
  mapReactionDbResponseData,
  mapCommentReplyDbResponseData,
  mapCommentReactionUserDbResponseData,
  mapReplyReactionUserDbResponseData,
  commentMappedData,
  replyMappedData,
  mapCommentDbResponseData,
  commentCountForMemory,
  commentCountForMultipleMemories,
  sendCommentNotificationToMemoryAuthor,
  sendReplyNotificationToCommentAuthorAndMemoryAuthor,
};
