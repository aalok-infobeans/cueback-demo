/* eslint-disable camelcase */
const HttpError = require('standard-http-error');
const BaseUseCase = require('../../../BaseUseCase');
const Role = require('../../../../common/enumerations/Role');
const { Comment, Reply, Reaction, Memory } = require('../../../../models');
const { decodeHashIDToSequenceID } = require('../../../../core/hashidUtils');
const { deleteCachedData } = require('../../../../core/redisUtils');
const {
  mapCommentDbResponseData,
  mapCommentReplyDbResponseData,
} = require('../../../../core/commentUtils');
const { envData } = require('../../../../config/config');

const { CACHE_PREFIX } = envData;
const redisKey = `${CACHE_PREFIX}-Memories-Comment`;
module.exports = class DeleteCommentsOrRepliesUseCase extends BaseUseCase {
  constructor(request, response, comment, reply, reaction, memory) {
    super(request, response);
    this.comment = comment;
    this.reply = reply;
    this.reaction = reaction;
    this.memory = memory;
    this.logger = this.logger.getContext('', {
      file: 'DeleteCommentsOrRepliesUseCase.js',
    });
  }

  async hardDeleteReply(replyID, userID, replyCommentID) {
    try {
      await this.reply.destroy({ where: { id: replyID, user_id: userID } });
      if (replyCommentID) {
        await this.reply.destroy({
          where: { id: replyID, comment_id: replyCommentID },
        });
      }
    } catch (error) {
      this.logger.error('Error occurred in hardDeleteReply ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async hardDeleteComments(commentID, userID, memoryID) {
    const transaction = await this.comment.sequelize.transaction();
    try {
      await this.reply.destroy({
        where: { comment_id: commentID },
        transaction,
      });
      await this.comment.destroy({
        where: {
          id: commentID,
          user_id: userID,
        },
        transaction,
      });
      if (memoryID) {
        await this.comment.destroy({
          where: {
            id: commentID,
            memory_id: memoryID,
          },
          transaction,
        });
      }
      await transaction.commit();
    } catch (error) {
      await transaction.rollback();
      this.logger.error('Error occurred in hardDeleteComments ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async softDeleteReply(reply, userID, replyCommentID) {
    try {
      await this.reply.update(
        { is_deleted: true },
        { where: { id: reply.id, user_id: userID } }
      );
      if (replyCommentID) {
        await this.reply.update(
          { is_deleted: true },
          {
            where: { id: reply.id, comment_id: replyCommentID },
          }
        );
      }
    } catch (error) {
      this.logger.error('Error occurred in softDeleteReply ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async softDeleteComments(comment, userID, memoryID) {
    const transaction = await this.comment.sequelize.transaction();
    try {
      await this.reply.update(
        { is_deleted: true },
        {
          where: { comment_id: comment.id },
          transaction,
        }
      );
      await this.comment.update(
        { is_deleted: true },
        {
          where: {
            id: comment.id,
            user_id: userID,
          },
          transaction,
        }
      );
      if (memoryID) {
        await this.comment.update(
          { is_deleted: true },
          {
            where: {
              id: comment.id,
              memory_id: memoryID,
            },
            transaction,
          }
        );
      }
      await transaction.commit();
    } catch (error) {
      await transaction.rollback();
      this.logger.error('Error occurred in softDeleteComments ::');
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

  async findAuthorByMemoryId(associatedMemoryID) {
    try {
      const result = await this.memory.findOne({
        where: { id: associatedMemoryID },
        attributes: ['id', 'owner_id'],
        raw: true,
      });
      return result;
    } catch (error) {
      this.logger.error('Error occured in findAuthorByMemoryId ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async getSoftDeletedComment(userID) {
    try {
      const isComment = await this.comment.findAll({
        where: { user_id: userID, is_deleted: true },
        raw: true,
      });
      return isComment;
    } catch (error) {
      this.logger.error('Error occurred in getSoftDeletedComment::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async getSoftDeletedReplies(userID) {
    try {
      const isComment = await this.reply.findAll({
        where: { user_id: userID, is_deleted: true },
        raw: true,
      });
      return isComment;
    } catch (error) {
      this.logger.error('Error occurred in getSoftDeletedReplies::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async getRepliesToComment(commentID) {
    try {
      const isReplies = await this.reply.findAll({
        where: { comment_id: commentID, is_deleted: true },
        raw: true,
      });
      const data = [];
      if (isReplies && isReplies.length) {
        for (let i = 0; i < isReplies.length; i += 1) {
          const collectionIDs = isReplies[i].id;
          data.push(collectionIDs);
        }
      }
      return data;
    } catch (error) {
      this.logger.error('Error occurred in getRepliesToComment::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    try {
      let memoryID;
      let replyCommentID;
      const { headers, body } = this.request;
      const { commentID, replyID } = body;
      const loggedInUser = this.request.user;
      await this.authorize(
        [Role.Alumni, Role.Superadmin, Role.Supervisor],
        loggedInUser,
        headers
      );
      const userID = loggedInUser.sub;
      const softDeletedCommentResult = await this.getSoftDeletedComment(userID);
      // Get soft deleted comments and hard delete them.
      if (softDeletedCommentResult && softDeletedCommentResult.length) {
        const lastDeletedComment = softDeletedCommentResult[0].id;
        const memoryIdForSoftDeletedComment =
          softDeletedCommentResult[0].memory_id;
        // const replyResult = await this.getRepliesToComment(
        //   lastDeletedComment
        // );
        await this.hardDeleteComments(
          lastDeletedComment,
          userID,
          memoryIdForSoftDeletedComment
        );
      }
      // soft delete the comments and its associated replies.
      if (commentID) {
        const decodeCommentID = decodeHashIDToSequenceID(commentID);
        const [decodedCommentID] = decodeCommentID;
        const comment = await Comment.findOne({
          where: {
            id: decodedCommentID,
          },
          raw: true,
        });
        if (!comment) {
          throw new HttpError(
            404,
            this.request.t(`commentID ${commentID} not found`)
          );
        }
        const { associatedMemoryID, commentAuthorID } =
          mapCommentDbResponseData(comment);
        const memoryResult = await this.findAuthorByMemoryId(
          associatedMemoryID
        );
        const { owner_id } = memoryResult;
        const memoryOwnerID = owner_id;
        if (userID === memoryOwnerID || userID === commentAuthorID) {
          memoryID = associatedMemoryID;
          await this.softDeleteComments(comment, userID, memoryID);
          await deleteCachedData(`${redisKey}-${decodedCommentID}`);
          return { data: {}, msgCode: 'COMMENT_REPLIES_DELETED' };
        }
        return {
          data: {},
          msgCode: 'NOT_AUTHORIZE_TO_DELETE_COMMENT_REPLIES',
        };
      }
      const softDeletedRepliesResult = await this.getSoftDeletedReplies(userID);
      // Get soft deleted replies and hard delete them.
      if (softDeletedRepliesResult && softDeletedRepliesResult.length) {
        const [{ id, comment_id, user_id }] = softDeletedRepliesResult;
        const lastDeletedReplyID = id;
        const lastDeletedReplyUserID = user_id;
        const lastDeletedReplyCommentID = comment_id;
        await this.hardDeleteReply(
          lastDeletedReplyID,
          lastDeletedReplyUserID,
          lastDeletedReplyCommentID
        );
      }
      if (replyID) {
        const decodeReplyID = decodeHashIDToSequenceID(replyID);
        const [decodedReplyID] = decodeReplyID;

        const reply = await Reply.findOne({
          where: {
            id: decodedReplyID,
          },
        });
        if (!reply) {
          throw new HttpError(
            404,
            this.request.t(`Reply ${replyID} not found`)
          );
        }
        const resultReplyData = await this.findMemoryIdByReplyId(
          decodedReplyID
        );
        const { associatedMemoryID, associatedCommentID, replyAuthor } =
          mapCommentReplyDbResponseData(resultReplyData);
        const memoryResult = await this.findAuthorByMemoryId(
          associatedMemoryID
        );
        const { owner_id } = memoryResult;
        const memoryOwnerID = owner_id;
        if (userID === memoryOwnerID || userID === replyAuthor) {
          replyCommentID = associatedCommentID;
          await this.softDeleteReply(reply, userID, replyCommentID);
          await deleteCachedData(`${redisKey}-${associatedMemoryID}`);
          return { data: {}, msgCode: 'REPLY_DELETED' };
        }
        return {
          data: {},
          msgCode: 'NOT_AUTHORIZE_TO_DELETE_COMMENT_REPLIES',
        };
      }
      throw new HttpError(400, this.request.t('Invalid request'));
    } catch (error) {
      this.logger.error('Error occurred in DeleteCommentsOrRepliesUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new DeleteCommentsOrRepliesUseCase(
      request,
      response,
      Comment,
      Reply,
      Reaction,
      Memory
    );
    return useCase;
  }
};
