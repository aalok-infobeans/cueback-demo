const BaseUseCase = require('../../../BaseUseCase');
const { Comment, Reply } = require('../../../../models');
const Role = require('../../../../common/enumerations/Role');
const {
  mapData,
  mapResponseData,
  mapReplyData,
  mapReplyResponseData,
  sendCommentNotificationToMemoryAuthor,
  sendReplyNotificationToCommentAuthorAndMemoryAuthor,
  sendReplyNotificationToMemoryAuthor,
} = require('../../../../core/commentUtils');
const CommentLevel = require('../../../../common/enumerations/CommentLevel');
const {
  getCachedData,
  deleteCachedData,
} = require('../../../../core/redisUtils');
const { decodeHashIDToSequenceID } = require('../../../../core/hashidUtils');
const {
  mapCommentReplyDbResponseData,
} = require('../../../../core/commentUtils');
const { envData } = require('../../../../config/config');

const { CACHE_PREFIX } = envData;
const redisKey = `${CACHE_PREFIX}-Memories-Comment`;

module.exports = class PostCommentOrReplyUseCase extends BaseUseCase {
  constructor(request, response, comment, reply) {
    super(request, response);
    this.comment = comment;
    this.reply = reply;
    this.logger = this.logger.getContext('', {
      file: 'PostCommentOrReplyUseCase.js',
    });
  }

  async createComment(mappedData) {
    try {
      const mapDataResult = await this.comment.create(mappedData);
      return mapDataResult;
    } catch (error) {
      this.logger.error('Error occured in createComment ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async createReply(mappedData) {
    try {
      const mapDataResult = await this.reply.create(mappedData);
      return mapDataResult;
    } catch (error) {
      this.logger.error('Error occured in createReply ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async findMemoryIdByCommentId(commentID) {
    try {
      const result = await this.comment.findByPk(commentID, {
        raw: true,
        attributes: ['memory_id'],
      });
      return result;
    } catch (error) {
      this.logger.error('Error occured in findMemoryIdByCommentId ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    const { body, headers } = this.request;
    const loggedInUser = this.request.user;
    const { memoryID, commentID } = body;
    if (memoryID) {
      const decodeMemoryID = decodeHashIDToSequenceID(memoryID);
      const [decodedMemoryID] = decodeMemoryID;
      const cachedResult = await getCachedData(
        `${redisKey}-${decodedMemoryID}`
      );
      if (cachedResult) {
        await deleteCachedData(`${redisKey}-${decodedMemoryID}`);
      }
    }
    if (commentID) {
      const decodeCommentID = decodeHashIDToSequenceID(commentID);
      const [decodedCommentID] = decodeCommentID;
      const resultData = await this.findMemoryIdByCommentId(decodedCommentID);
      const { associatedMemoryID } = mapCommentReplyDbResponseData(resultData);
      const cachedResult = await getCachedData(
        `${redisKey}-${associatedMemoryID}`
      );
      if (cachedResult) {
        await deleteCachedData(`${redisKey}-${associatedMemoryID}`);
      }
    }

    await this.authorize(
      [Role.Alumni, Role.Superadmin, Role.Supervisor],
      loggedInUser,
      headers
    );

    const userID = loggedInUser.sub;

    try {
      let data;
      let msgCode;
      switch (body.level) {
        case CommentLevel.Comment: {
          const mappedData = mapData(body, userID);
          const commentData = await this.createComment(mappedData);
          this.logger.info(`Added comment :: ${JSON.stringify(commentData)}`);
          const comment = mapResponseData(commentData);
          data = comment;
          msgCode = 'DATA_UPDATED';

          // post notification for the comment asynchronously.
          sendCommentNotificationToMemoryAuthor(
            mappedData.memory_id[0],
            comment
          )
            .then((response) => {
              this.logger.info(
                `'Comment' notification created for commenter: ${
                  mappedData.user_id
                }, on memory id: ${
                  mappedData.memory_id
                }. Response: ${JSON.stringify(response)}`
              );
            })
            .catch((error) => {
              this.logger.error(
                `Failed to create 'Comment' notification for commenter: ${mappedData.user_id}, memory id: ${mappedData.memory_id}. Error: ${error.stack}`
              );
            });

          break;
        }
        case CommentLevel.Reply: {
          const mappedData = mapReplyData(body, userID);
          const replyData = await this.createReply(mappedData);
          this.logger.info(`Added reply :: ${JSON.stringify(replyData)}`);
          const reply = mapReplyResponseData(replyData);
          data = reply;
          msgCode = 'DATA_UPDATED';
          // post notification for the reply to comment author.
          sendReplyNotificationToCommentAuthorAndMemoryAuthor(
            mappedData.comment_id[0],
            reply
          )
            .then((response) => {
              this.logger.info(
                `Reply Notification created for replier: ${reply.userID} and replyID: ${reply.replyID}`
              );
            })
            .catch((error) => {
              this.logger.error(
                `Failed to create 'Reply' notification for replier: ${reply.userID} and replyID: ${reply.replyID}, error: ${error.stack}`
              );
            });

          break;
        }
        default: {
          data = {};
          msgCode = 'DATA_FAILURE';
          break;
        }
      }
      return { data, msgCode };
    } catch (error) {
      let errorMsg;
      switch (body.level) {
        case CommentLevel.Comment: {
          errorMsg = 'Error occurred in saving comment.';
          break;
        }
        case CommentLevel.Reply: {
          errorMsg = 'Error occurred in saving reply.';
          break;
        }
        default: {
          errorMsg = 'Error occurred in saving data.';
          break;
        }
      }
      this.logger.error(
        `Error occurred in PostCommentOrReplyUseCase :: ${errorMsg}`
      );
      this.logger.error(error.stack);
      throw new Error(errorMsg);
    }
  }

  static create(request, response) {
    const useCase = new PostCommentOrReplyUseCase(
      request,
      response,
      Comment,
      Reply
    );
    return useCase;
  }
};
