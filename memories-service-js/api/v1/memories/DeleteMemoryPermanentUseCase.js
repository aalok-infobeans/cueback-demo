const fs = require('fs');
const HttpError = require('standard-http-error');
const { Op } = require('sequelize');
const { decodeHashIDToSequenceID } = require('../../../core/hashidUtils');
const BaseUseCase = require('../../BaseUseCase');
const {
  Memory,
  MemoryShare,
  MemoryWhoElseWasThere,
  MemoryCollaborator,
  MemoryIntoCollection,
  MemoryTag,
  Collection,
  Comment,
  Reply,
  Reaction,
  MigrateMemoryMap,
} = require('../../../models');
const Role = require('../../../common/enumerations/Role');
const db = require('../../../models');
const { callMediaService } = require('../../../core/serviceCallUtils');
const { deleteCachedData } = require('../../../core/redisUtils');
const { envData } = require('../../../config/config');
const MemoryStatusType = require('../../../common/enumerations/MemoryStatusType');
const AppType = require('../../../common/enumerations/AppType');
const Platform = require('../../../common/enumerations/PlatformType');

const { CACHE_PREFIX, INTERNAL_CALL_USERNAME, INTERNAL_CALL_PASSWORD } =
  envData;
const redisKey = `${CACHE_PREFIX}-Memories`;
const redisKeyForAllRecentMemoryID = `${CACHE_PREFIX}-All-Recent-Memories`;
const redisKeyForAllTimelineMemoryID = `${CACHE_PREFIX}-All-Timeline-Memories`;
const redisKeyForRecentMemoryID = `${CACHE_PREFIX}-Recent-Memories`;
const redisKeyForTimelineMemoryID = `${CACHE_PREFIX}-Timeline-Memories`;
const redisKeyForMeAndSharedMemoryIDForRecent = `${CACHE_PREFIX}-Me-Shared-Recent-Memories`;
const redisKeyForMeAndSharedMemoryIDForTimeline = `${CACHE_PREFIX}-Me-Shared-Timeline-Memories`;
const redisKeyForOnlySharedMemoryIDForRecent = `${CACHE_PREFIX}-Only-Shared-Memories`;
const redisKeyForOnlySharedMemoryIDForTimeline = `${CACHE_PREFIX}-Only-Shared-Timeline-Memories`;

module.exports = class DeleteMemoryPermanentUseCase extends BaseUseCase {
  constructor(
    request,
    response,
    memory,
    memoryShare,
    memoryWhoElseWasThere,
    memoryCollaborator,
    memoryIntoCollection,
    memoryTag,
    collection,
    comment,
    reply,
    reaction,
    migrateMemoryMap
  ) {
    super(request, response);
    this.memory = memory;
    this.memoryShare = memoryShare;
    this.memoryWhoElseWasThere = memoryWhoElseWasThere;
    this.memoryCollaborator = memoryCollaborator;
    this.memoryIntoCollection = memoryIntoCollection;
    this.memoryTag = memoryTag;
    this.collection = collection;
    this.comment = comment;
    this.reply = reply;
    this.reaction = reaction;
    this.migrateMemoryMap = migrateMemoryMap;
    this.logger = this.logger.getContext('', {
      file: 'DeleteMemoryUseCase.js',
    });
  }

  validate(decodeMemoryID) {
    const { memoryID } = this.request.params;
    if (!memoryID) {
      throw new HttpError(400, this.request.t('MEMORY_ID_EMPTY'));
    }
    if (!decodeMemoryID.length) {
      throw new HttpError(400, this.request.t('INVALID_MEMORY_ID'));
    }
  }

  async findMemory(t, memoryID, authorID) {
    try {
      const isMemory = await this.memory.findOne({
        where: { id: +memoryID, owner_id: authorID },
        transaction: t,
      });
      if (isMemory && isMemory.status !== MemoryStatusType.Deleted) {
        throw new HttpError(
          400,
          this.request.t('MEMORY_NOT_IN_DELETED_STATUS')
        );
      }

      return isMemory;
    } catch (error) {
      this.logger.error(
        'Error occurred in findMemory of DeleteMemoryUseCase::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  async deleteMemory(t, memoryID, authorID) {
    try {
      const isMemoryDelete = await this.memory.destroy({
        where: { id: +memoryID, owner_id: authorID },
        transaction: t,
      });
      return isMemoryDelete;
    } catch (error) {
      this.logger.error(
        'Error occurred in deleteMemory of DeleteMemoryUseCase::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  async deleteMemoryForShare(t, memoryID) {
    try {
      const isDeleteMemoryForShare = await this.memoryShare.destroy({
        where: { memory_id: +memoryID },
        transaction: t,
      });
      return isDeleteMemoryForShare;
    } catch (error) {
      this.logger.error(
        'Error occurred in deleteMemoryForShare of DeleteMemoryUseCase::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  async deleteMemoryWhoElseWasThere(t, memoryID) {
    try {
      const isDeleteMemoryWhoElseWasThere =
        await this.memoryWhoElseWasThere.destroy({
          where: { memory_id: +memoryID },
          transaction: t,
        });
      return isDeleteMemoryWhoElseWasThere;
    } catch (error) {
      this.logger.error(
        'Error occurred in deleteMemoryWhoElseWasThere of DeleteMemoryUseCase::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  async deleteMemoryCollaborators(t, memoryID) {
    try {
      const isDeleteMemoryCollaborators = await this.memoryCollaborator.destroy(
        {
          where: { memory_id: +memoryID },
          transaction: t,
        }
      );
      return isDeleteMemoryCollaborators;
    } catch (error) {
      this.logger.error(
        'Error occurred in deleteMemoryCollaborators of DeleteMemoryUseCase::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  async deleteMemoryToCollections(t, memoryID) {
    try {
      const isDeleteMemoryToCollections =
        await this.memoryIntoCollection.destroy({
          where: { memory_id: +memoryID },
          transaction: t,
        });
      return isDeleteMemoryToCollections;
    } catch (error) {
      this.logger.error(
        'Error occurred in deleteMemoryToCollections of DeleteMemoryUseCase::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  async deleteMemoryTags(t, memoryID) {
    try {
      const isDeleteMemoryTags = await this.memoryTag.destroy({
        where: { memory_id: +memoryID },
        transaction: t,
      });
      return isDeleteMemoryTags;
    } catch (error) {
      this.logger.error(
        'Error occurred in deleteMemoryTags of DeleteMemoryUseCase::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  async getMemoryComments(t, memoryID) {
    try {
      const memoryComments = await this.comment.findAll({
        attributes: ['id'],
        where: { memory_id: +memoryID },
        transaction: t,
      });
      const memoryCommentIds = memoryComments.map((comment) => comment.id); // get an array of id field values

      return memoryCommentIds;
    } catch (error) {
      this.logger.error(
        'Error occurred in getMemoryComments of DeleteMemoryUseCase::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  async getCommentReply(t, memoryCommentID) {
    try {
      const commentReply = await this.reply.findAll({
        attributes: ['id'],
        where: { comment_id: { [Op.in]: memoryCommentID } },
        transaction: t,
      });
      const commentReplyIds = commentReply.map((reply) => reply.id); // get an array of id field values

      return commentReplyIds;
    } catch (error) {
      this.logger.error(
        'Error occurred in getCommentReply of DeleteMemoryUseCase::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  async deleteMemoryComments(t, memoryID) {
    try {
      const isDeleteMemoryComments = await this.comment.destroy({
        where: { memory_id: +memoryID },
        transaction: t,
      });
      return isDeleteMemoryComments;
    } catch (error) {
      this.logger.error(
        'Error occurred in deleteMemoryComments of DeleteMemoryUseCase::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  async deleteMemoryReply(t, memoryCommentID) {
    try {
      const isDeleteMemoryComments = await this.reply.destroy({
        where: { comment_id: { [Op.in]: memoryCommentID } },
        transaction: t,
      });
      return isDeleteMemoryComments;
    } catch (error) {
      this.logger.error(
        'Error occurred in deleteMemoryReply of DeleteMemoryUseCase::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  async deleteMemoryReactions(t, memoryID, memoryCommentIDs, commentReplyIDs) {
    try {
      const isDeleteMemoryReactions = await this.reaction.destroy({
        where: {
          [Op.or]: [
            { memory_id: +memoryID },
            { comment_id: { [Op.in]: memoryCommentIDs } },
            { reply_id: { [Op.in]: commentReplyIDs } },
          ],
        },
        transaction: t,
      });
      return isDeleteMemoryReactions;
    } catch (error) {
      this.logger.error(
        'Error occurred in deleteMemoryReactions of DeleteMemoryUseCase::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  async softDeleteMigrateMemoryMap(t, memoryID) {
    try {
      const isUpdate = await this.migrateMemoryMap.update(
        { is_deleted: true },
        {
          where: { new_id: +memoryID },
          transaction: t,
        }
      );
      return isUpdate;
    } catch (error) {
      this.logger.error('Error occurred in softDeleteMigrateMemoryMap');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async callDeleteMediaService(t, memoryID) {
    const getMediaEndPoint = '/v1/media/content/';
    const headers = {
      username: INTERNAL_CALL_USERNAME,
      password: INTERNAL_CALL_PASSWORD,
      apptype: AppType.MicroService,
      platform: Platform.Other,
    };
    try {
      const response = await callMediaService({
        endPoint: `${getMediaEndPoint}${memoryID}`,
        headers,
        methodName: 'DELETE',
      });
      return response.code === 200;
    } catch (error) {
      this.logger.error('Error occurred in callMediaService ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    let msgCode;
    const { memoryID } = this.request.params;
    const { headers } = this.request;
    const decodeMemoryID = decodeHashIDToSequenceID(memoryID); // Its output always in array format
    const [decodedMemoryID] = decodeMemoryID;
    this.validate(decodeMemoryID);
    let authorID;
    if (headers.apptype != AppType.MicroService) {
      const loggedInUser = this.request.user;
      authorID = loggedInUser.sub;
      await this.authorize(
        [Role.Alumni, Role.Superadmin, Role.Supervisor],
        loggedInUser,
        headers
      );
    } else {
      // For the internal service call, userid should pass in the request headers
      authorID = headers.userid;
    }
    try {
      const result = await db.sequelize.transaction(async (t) => {
        const isMemory = await this.findMemory(t, decodedMemoryID, authorID);

        if (isMemory) {
          await this.deleteMemoryForShare(t, decodedMemoryID);

          await this.deleteMemoryWhoElseWasThere(t, decodedMemoryID);

          await this.deleteMemoryCollaborators(t, decodedMemoryID);

          await this.deleteMemoryToCollections(t, decodedMemoryID);

          await this.callDeleteMediaService(t, decodedMemoryID);

          await this.deleteMemoryTags(t, decodedMemoryID);

          // get comment id's associated with memory to be deleted
          const memoryCommentIDs = await this.getMemoryComments(
            t,
            decodedMemoryID
          );

          // get reply id's associated with comment IDs
          const commentReplyIDs = await this.getCommentReply(
            t,
            memoryCommentIDs
          );

          // delete reactions
          await this.deleteMemoryReactions(
            t,
            decodedMemoryID,
            memoryCommentIDs,
            commentReplyIDs
          );

          // delete reply
          await this.deleteMemoryReply(t, memoryCommentIDs);

          // delete comments
          await this.deleteMemoryComments(t, decodedMemoryID);

          // soft deleting record from migrate_memory_map table
          await this.softDeleteMigrateMemoryMap(t, decodedMemoryID);

          const isMemoryDelete = await this.deleteMemory(
            t,
            decodedMemoryID,
            authorID
          );

          if (isMemoryDelete === 0) {
            msgCode = 'MEMORY_NOT_DELETED';
          } else {
            msgCode = 'MEMORY_DELETED';
            const key = decodedMemoryID;

            await Promise.all([
              deleteCachedData(`${redisKey}-${authorID}-${key}`),
              deleteCachedData(`${redisKeyForAllRecentMemoryID}-${authorID}`),
              deleteCachedData(`${redisKeyForAllTimelineMemoryID}-${authorID}`),
              deleteCachedData(`${redisKeyForRecentMemoryID}-${authorID}`),
              deleteCachedData(`${redisKeyForTimelineMemoryID}-${authorID}`),
              deleteCachedData(
                `${redisKeyForMeAndSharedMemoryIDForRecent}-${authorID}`
              ),
              deleteCachedData(
                `${redisKeyForMeAndSharedMemoryIDForTimeline}-${authorID}`
              ),
              deleteCachedData(
                `${redisKeyForOnlySharedMemoryIDForRecent}-${authorID}`
              ),
              deleteCachedData(
                `${redisKeyForOnlySharedMemoryIDForTimeline}-${authorID}`
              ),
            ]);
            this.logger.info(
              `deleteCachedData for key ${redisKey}-${authorID}-${key} and ${redisKeyForRecentMemoryID}-${authorID} and ${redisKeyForAllRecentMemoryID}-${authorID}`
            );
          }
        } else {
          msgCode = 'RECORD_NOT_FOUND';
        }
        return { msgCode };
      });
      return { data: {}, msgCode: result.msgCode };
    } catch (error) {
      this.logger.error('Error occurred in DeleteMemoryUseCase ::');
      this.logger.error(error.stack);
      throw error;
    } finally {
      const dateTime = new Date();
      const data = `< Memory ID ${memoryID}(${decodedMemoryID}) has been deleted by user ${authorID} on ${dateTime.toISOString()} >`;
      fs.appendFile('auditlogs/deleted-memory-audit-log.txt', data, (err) => {
        if (err) {
          this.logger.error(JSON.stringify(err));
        }
      });
    }
  }

  static create(request, response) {
    const useCase = new DeleteMemoryPermanentUseCase(
      request,
      response,
      Memory,
      MemoryShare,
      MemoryWhoElseWasThere,
      MemoryCollaborator,
      MemoryIntoCollection,
      MemoryTag,
      Collection,
      Comment,
      Reply,
      Reaction,
      MigrateMemoryMap
    );
    return useCase;
  }
};
