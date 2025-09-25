/* eslint-disable camelcase */
const HttpError = require('standard-http-error');
const BaseUseCase = require('../../../BaseUseCase');
const Role = require('../../../../common/enumerations/Role');
const { Comment, Reply, Reaction, Memory } = require('../../../../models');
const db = require('../../../../models');
const { decodeHashIDToSequenceID } = require('../../../../core/hashidUtils');
const {
  mapCommentDbResponseData,
  mapCommentReplyDbResponseData,
} = require('../../../../core/commentUtils');

module.exports = class RecoverSoftDeletedCommentOrReply extends BaseUseCase {
  constructor(request, response, comment, reply, reaction, memory) {
    super(request, response);
    this.comment = comment;
    this.reply = reply;
    this.reaction = reaction;
    this.memory = memory;
    this.logger = this.logger.getContext('', {
      file: 'RecoverSoftDeletedCommentOrReply.js',
    });
  }

  async findSoftDeletedComments(commentID) {
    try {
      const softDeletedComments = await this.comment.findOne({
        where: { id: +commentID, is_deleted: true },
        raw: true,
      });
      return softDeletedComments;
    } catch (error) {
      this.logger.error('Error occurred in findSoftDeletedComments');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async recoverSoftDeletedRepliesOnComment(t, commentID) {
    try {
      const recoverDeletedRepliesOnComment = await this.reply.update(
        { is_deleted: false },
        {
          where: { comment_id: +commentID },
          transaction: t,
        }
      );
      return recoverDeletedRepliesOnComment;
    } catch (error) {
      this.logger.error(
        'Error occurred in recoverSoftDeletedRepliesOnComment::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  async recoverSoftDeletedComment(t, commentID, userID) {
    try {
      const recoverDeletedComment = await this.comment.update(
        { is_deleted: false },
        {
          where: { id: +commentID, is_deleted: true },
          transaction: t,
        }
      );
      return recoverDeletedComment;
    } catch (error) {
      this.logger.error('Error occurred in recoverSoftDeletedComment::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async findSoftDeletedReplies(replyID) {
    try {
      const softDeletedReplies = await this.reply.findOne({
        where: { id: +replyID, is_deleted: true },
        raw: true,
      });
      return softDeletedReplies;
    } catch (error) {
      this.logger.error('Error occurred in findSoftDeletedReplies');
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

  async recoverSoftDeletedReplies(t, replyID) {
    try {
      const recoverDeletedReply = await this.reply.update(
        { is_deleted: false },
        {
          where: { id: +replyID },
          transaction: t,
        }
      );
      return recoverDeletedReply;
    } catch (error) {
      this.logger.error('Error occurred in recoverSoftDeletedReplies::');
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

  async execute() {
    const loggedInUser = this.request.user;
    const { headers, body } = this.request;
    await this.authorize(
      [Role.Alumni, Role.Superadmin, Role.Supervisor],
      loggedInUser,
      headers
    );
    const { commentID, replyID } = body;
    const userID = loggedInUser.sub;
    try {
      if (commentID) {
        const decodeCommentID = decodeHashIDToSequenceID(commentID);
        const [decodedCommentID] = decodeCommentID;
        const isSoftDeletedComment = await this.findSoftDeletedComments(
          +decodedCommentID
        );
        if (!isSoftDeletedComment) {
          throw new HttpError(
            404,
            this.request.t(`commentID ${commentID} not found`)
          );
        }
        const { associatedMemoryID, commentAuthorID } =
          mapCommentDbResponseData(isSoftDeletedComment);
        const memoryResult = await this.findAuthorByMemoryId(
          associatedMemoryID
        );
        const { owner_id } = memoryResult;
        const memoryOwnerID = owner_id;
        if (userID === memoryOwnerID || userID === commentAuthorID) {
          await db.sequelize.transaction(async (t) => {
            await this.recoverSoftDeletedRepliesOnComment(t, +decodedCommentID);
            await this.recoverSoftDeletedComment(t, +decodedCommentID, userID);
          });
          return { msgCode: 'COMMENTS_AND_REPLIES_RECOVERED' };
        }
        throw new HttpError(
          400,
          this.request.t('Not authorize to perform this action')
        );
      }
      if (replyID) {
        const decodeReplyID = decodeHashIDToSequenceID(replyID);
        const [decodedReplyID] = decodeReplyID;
        const isSoftDeletedReply = await this.findSoftDeletedReplies(
          +decodedReplyID
        );
        if (!isSoftDeletedReply) {
          throw new HttpError(
            404,
            this.request.t(`replyID ${replyID} not found`)
          );
        }
        const resultReplyData = await this.findMemoryIdByReplyId(
          decodedReplyID
        );
        const { associatedMemoryID, replyAuthor } =
          mapCommentReplyDbResponseData(resultReplyData);
        const memoryResult = await this.findAuthorByMemoryId(
          associatedMemoryID
        );
        const { owner_id } = memoryResult;
        const memoryOwnerID = owner_id;
        if (userID === memoryOwnerID || userID === replyAuthor) {
          await db.sequelize.transaction(async (t) => {
            await this.recoverSoftDeletedReplies(t, +decodedReplyID);
          });
          return { msgCode: 'REPLY_RECOVERED' };
        }
        throw new HttpError(
          400,
          this.request.t('Not authorize to perform this action')
        );
      }
      throw new HttpError(400, this.request.t('Invalid request'));
    } catch (error) {
      this.logger.error(
        'Error occurred in RecoverSoftDeletedCommentOrReply ::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new RecoverSoftDeletedCommentOrReply(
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
