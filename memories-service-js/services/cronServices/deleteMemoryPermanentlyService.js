const fs = require('fs');
const { Op } = require('sequelize');
const sequelize = require('sequelize');
const contextLogger = require('../../core/logger');
const db = require('../../models');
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
} = require('../../models');
const MemoryStatus = require('../../common/enumerations/MemoryStatusType');
const { envData } = require('../../config/config');

const { CONTENT_AUTO_DELETE_DAYS_LIMIT } = envData;
const logger = contextLogger.getContext('', {
  file: 'deleteMemoryPermanentlyService.js',
});

module.exports = class DeleteMemoryPermanentlyService {
  constructor(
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
  }

  async deleteMemory(t, memoryID, authorID) {
    try {
      const isMemoryDelete = await this.memory.destroy({
        where: { id: +memoryID, owner_id: authorID },
        transaction: t,
      });
      return isMemoryDelete;
    } catch (error) {
      logger.error('Error occurred in deleteMemory');
      logger.error(error.stack);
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
      logger.error('Error occurred in deleteMemoryForShare');
      logger.error(error.stack);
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
      logger.error('Error occurred in deleteMemoryWhoElseWasThere');
      logger.error(error.stack);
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
      logger.error('Error occurred in deleteMemoryCollaborators');
      logger.error(error.stack);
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
      logger.error('Error occurred in deleteMemoryToCollections');
      logger.error(error.stack);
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
      logger.error('Error occurred in deleteMemoryTags');
      logger.error(error.stack);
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
      logger.error('Error occurred in getMemoryComments');
      logger.error(error.stack);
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
      logger.error('Error occurred in getCommentReply');
      logger.error(error.stack);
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
      logger.error('Error occurred in deleteMemoryComments');
      logger.error(error.stack);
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
      logger.error('Error occurred in deleteMemoryReply');
      logger.error(error.stack);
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
      logger.error('Error occurred in deleteMemoryReactions');
      logger.error(error.stack);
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
      logger.error('Error occurred in softDeleteMigrateMemoryMap');
      logger.error(error.stack);
      throw error;
    }
  }
  // Replace the endpoint with HARD DELETE Media end point.
  // async callDeleteMediaService(t, memoryID, headers) {
  //   const getMediaEndPoint = '/v1/media/soft/content/';
  //   try {
  //     const response = await callMediaService({
  //       endPoint: `${getMediaEndPoint}${memoryID}`,
  //       headers,
  //       methodName: 'DELETE',
  //     });
  //     return response.code === 200;
  //   } catch (error) {
  //    logger.error('Error occurred in callMediaService ::');
  //    logger.error(error.stack);
  //     throw error;
  //   }
  // }
  // TODD we have to create memory logs for further reference

  // async createMemoryLog(memoryList) {}

  async deleteMemoryPermanently(memoryID, authorID) {
    const result = await db.sequelize.transaction(async (t) => {
      await this.deleteMemoryForShare(t, memoryID);

      await this.deleteMemoryWhoElseWasThere(t, memoryID);

      await this.deleteMemoryCollaborators(t, memoryID);

      await this.deleteMemoryToCollections(t, memoryID);

      // this.callDeleteMediaService(t, memoryID, headers);

      await this.deleteMemoryTags(t, memoryID);

      // get comment id's associated with memory to be deleted
      const memoryCommentIDs = await this.getMemoryComments(t, memoryID);

      // get reply id's associated with comment IDs
      const commentReplyIDs = await this.getCommentReply(t, memoryCommentIDs);

      // delete reactions
      await this.deleteMemoryReactions(
        t,
        memoryID,
        memoryCommentIDs,
        commentReplyIDs
      );

      // delete reply
      await this.deleteMemoryReply(t, memoryCommentIDs);

      // delete comments
      await this.deleteMemoryComments(t, memoryID);
      // soft deleting record from migrate_memory_map table
      await this.softDeleteMigrateMemoryMap(t, memoryID);

      const isMemoryDelete = await this.deleteMemory(t, memoryID, authorID);

      return isMemoryDelete;
    });
    return result;
  }

  async getMemories(daysLimit) {
    try {
      const memoryList = await this.memory.findAll({
        where: {
          [Op.and]: [
            sequelize.where(
              sequelize.fn(
                'datediff',
                sequelize.fn('NOW'),
                sequelize.col('updated_at')
              ),
              {
                [Op.gte]: +daysLimit,
              }
            ),
            { status: MemoryStatus.Deleted },
          ],
        },
        attributes: [
          ['id', 'memoryID'],
          'updated_at',
          'status',
          ['owner_id', 'authorID'],
        ],
        raw: true,
      });
      return memoryList;
    } catch (error) {
      logger.error('Error occurred in getMemories');
      logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    const daysLimit = CONTENT_AUTO_DELETE_DAYS_LIMIT;
    const logTrail = [];
    const dateTime = new Date();
    try {
      // get list of memories which neeed to be deleted permanently.
      logger.info(
        `STEP I : get the memories which need to be deleted permanently`
      );
      const memoriesToBeDeleted = await this.getMemories(daysLimit);
      if (memoriesToBeDeleted && memoriesToBeDeleted.length) {
        for (let i = 0; i < memoriesToBeDeleted.length; i += 1) {
          const { memoryID, authorID } = memoriesToBeDeleted[i];
          logger.info(
            `STEP II : Delete memory content of memoryID ${memoryID} and ownerID ${authorID} permanently`
          );
          // eslint-disable-next-line no-await-in-loop
          await this.deleteMemoryPermanently(memoryID, authorID);
          logTrail.push(
            `< Memory ID ${memoryID} has been deleted via cron on ${dateTime.toISOString()} >`
          );
        }
      } else {
        logger.info('No memory found to be deleted permanently');
      }
    } catch (error) {
      logger.error(
        'Error occurred in DeleteMemoryPermanentlyService:execute() ::'
      );
      logger.error(error.stack);
      throw error;
    } finally {
      const data = logTrail.join(',');
      fs.appendFile('auditlogs/deleted-memory-audit-log.txt', data, (err) => {
        if (err) {
          logger.error(err);
        }
      });
    }
  }

  static create() {
    const service = new DeleteMemoryPermanentlyService(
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
    return service;
  }
};
