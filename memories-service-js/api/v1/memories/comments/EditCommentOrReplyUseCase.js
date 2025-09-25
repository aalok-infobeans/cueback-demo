const BaseUseCase = require('../../../BaseUseCase');
const { Comment, Reply } = require('../../../../models');
const Role = require('../../../../common/enumerations/Role');
const {
  mapResponseData,
  mapReplyResponseData,
} = require('../../../../core/commentUtils');
const CommentLevel = require('../../../../common/enumerations/CommentLevel');
const { decodeHashIDToSequenceID } = require('../../../../core/hashidUtils');
const {
  getCachedData,
  deleteCachedData,
} = require('../../../../core/redisUtils');

const {
  mapCommentReplyDbResponseData,
} = require('../../../../core/commentUtils');
const { envData } = require('../../../../config/config');

const { CACHE_PREFIX } = envData;
const redisKey = `${CACHE_PREFIX}-Memories-Comment`;

module.exports = class EditCommentOrReplyUseCase extends BaseUseCase {
  constructor(request, response, comment, reply) {
    super(request, response);
    this.comment = comment;
    this.reply = reply;
    this.logger = this.logger.getContext('', {
      file: 'EditCommentOrReplyUseCase.js',
    });
  }

  async updateComment(commentID, commentText, userID) {
    try {
      await this.comment.update(
        { comment_text: commentText },
        {
          where: { id: commentID, is_deleted: false, user_id: userID },
          returning: true,
        }
      );
      return await this.comment.findOne({ where: { id: commentID } });
    } catch (error) {
      this.logger.error('Error occured in updateComment ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async updateReply(replyID, replyText, userID) {
    try {
      await this.reply.update(
        { reply_text: replyText },
        {
          where: { id: replyID, is_deleted: false, user_id: userID },
          returning: true,
        }
      );
      return await this.reply.findOne({ where: { id: replyID } });
    } catch (error) {
      this.logger.error('Error occured in updateReply ::');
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

  async findMemoryIdByReplyId(replyID) {
    try {
      const result = await this.comment.findOne({
        attributes: ['memory_id'],
        include: [
          {
            model: Reply,
            where: { id: +replyID },
          },
        ],
        raw: true,
        subQuery: false,
      });
      return result;
    } catch (error) {
      this.logger.error('Error occurred in findMemoryIdByReplyId::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    const { body, headers } = this.request;
    const loggedInUser = this.request.user;
    await this.authorize(
      [Role.Alumni, Role.Superadmin, Role.Supervisor],
      loggedInUser,
      headers
    );
    const { commentID, replyID } = body;
    if (commentID) {
      const decodeCommentID = decodeHashIDToSequenceID(commentID);
      const [decodedCommentID] = decodeCommentID;
      const resultCommentData = await this.findMemoryIdByCommentId(
        decodedCommentID
      );
      const { associatedMemoryID } =
        mapCommentReplyDbResponseData(resultCommentData);
      if (associatedMemoryID) {
        const cachedResult = await getCachedData(
          `${redisKey}-${associatedMemoryID}`
        );
        if (cachedResult) {
          await deleteCachedData(`${redisKey}-${associatedMemoryID}`);
        }
      }
    }
    if (replyID) {
      const decodeReplyID = decodeHashIDToSequenceID(replyID);
      const [decodedReplyID] = decodeReplyID;
      const resultReplyData = await this.findMemoryIdByReplyId(decodedReplyID);
      const { associatedMemoryID } =
        mapCommentReplyDbResponseData(resultReplyData);
      if (associatedMemoryID) {
        const cachedResult = await getCachedData(
          `${redisKey}-${associatedMemoryID}`
        );
        if (cachedResult) {
          await deleteCachedData(`${redisKey}-${associatedMemoryID}`);
        }
      }
    }

    try {
      let data;
      let msgCode;
      if (commentID) {
        const decodedCommentID = decodeHashIDToSequenceID(body.commentID);
        const commentData = await this.updateComment(
          decodedCommentID,
          body.text,
          loggedInUser.sub
        );
        this.logger.info(`Updated comment :: ${JSON.stringify(commentData)}`);
        const comment = mapResponseData(commentData);
        data = comment;
        msgCode = 'DATA_UPDATED';
      } else if (replyID) {
        const decodedReplyID = decodeHashIDToSequenceID(body.replyID);
        const replyData = await this.updateReply(
          decodedReplyID,
          body.text,
          loggedInUser.sub
        );
        this.logger.info(`Updated reply :: ${JSON.stringify(replyData)}`);
        const reply = mapReplyResponseData(replyData);
        data = reply;
        msgCode = 'DATA_UPDATED';
      } else {
        data = {};
        msgCode = 'DATA_UPDATE_FAILED';
      }
      return { data, msgCode };
    } catch (error) {
      let errorMsg;
      switch (body.level) {
        case CommentLevel.Comment: {
          errorMsg = 'Error occurred in updating comment.';
          break;
        }
        case CommentLevel.Reply: {
          errorMsg = 'Error occurred in updating reply.';
          break;
        }
        default: {
          errorMsg = 'Error occurred in updating data.';
          break;
        }
      }
      this.logger.error(
        `Error occurred in EditCommentOrReplyUseCase :: ${errorMsg}`
      );
      this.logger.error(error.stack);
      throw new Error(errorMsg);
    }
  }

  static create(request, response) {
    const useCase = new EditCommentOrReplyUseCase(
      request,
      response,
      Comment,
      Reply
    );
    return useCase;
  }
};
