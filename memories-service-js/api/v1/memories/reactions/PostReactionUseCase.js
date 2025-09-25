const BaseUseCase = require('../../../BaseUseCase');
const { Reaction, Comment, Reply, Memory } = require('../../../../models');
const Role = require('../../../../common/enumerations/Role');
const {
  mapReactionData,
  mapReactionResponseData,
} = require('../../../../core/commentUtils');
const { decodeHashIDToSequenceID } = require('../../../../core/hashidUtils');
const {
  getCachedData,
  deleteCachedData,
} = require('../../../../core/redisUtils');
const {
  mapReactionDbResponseData,
  sendReactionNotificationToMemoryAuthor,
} = require('../../../../core/reactionUtils');
const { envData } = require('../../../../config/config');

const { CACHE_PREFIX } = envData;
const redisKey = `${CACHE_PREFIX}-Memories-Comment`;

module.exports = class PostReactionUseCase extends BaseUseCase {
  constructor(request, response, reaction, comment, reply, memory) {
    super(request, response);
    this.reaction = reaction;
    this.comment = comment;
    this.reply = reply;
    this.memory = memory;
    this.logger = this.logger.getContext('', {
      file: 'PostReactionUseCase.js',
    });
  }

  async createReaction(mappedData) {
    try {
      const reaction = await Reaction.create(mappedData);
      return reaction;
    } catch (error) {
      this.logger.error('Error occured in createReaction ::');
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
    const { memoryID, commentID, replyID } = body;
    let memoryData = null;
    if (memoryID) {
      const decodeMemoryID = decodeHashIDToSequenceID(memoryID);
      const [decodedMemoryID] = decodeMemoryID;
      // get the memory owner from DB and check if the logged in user is the owner
      // if it is the owner, we dont add the reaction to the memory
      // as the owner cannot react to his own memory
      memoryData = await this.memory.findByPk(decodedMemoryID, {
        raw: true,
      });
      if (memoryData.owner_id === loggedInUser.sub) {
        throw new Error('Owner cannot react to his own memory');
      }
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
      const { associatedMemoryID } = mapReactionDbResponseData(resultData);
      const cachedResult = await getCachedData(
        `${redisKey}-${associatedMemoryID}`
      );
      if (cachedResult) {
        await deleteCachedData(`${redisKey}-${associatedMemoryID}`);
      }
    }
    if (replyID) {
      const decodeReplyID = decodeHashIDToSequenceID(replyID);
      const [decodedReplyID] = decodeReplyID;
      const resultData = await this.findMemoryIdByReplyId(decodedReplyID);
      const { associatedMemoryID } = mapReactionDbResponseData(resultData);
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
      const mappedData = mapReactionData(body, userID);
      const reactionData = await this.createReaction(mappedData);
      this.logger.info(`Added comment :: ${JSON.stringify(reactionData)}`);
      const reaction = mapReactionResponseData(reactionData);

      // in case the reaction was on memory
      // post a notifiction from the reactor to memory owner
      if (mappedData.memory_id && memoryData) {
        await sendReactionNotificationToMemoryAuthor(memoryData, {
          reactionID: reaction.reactionID,
          reactionEmoji: reaction.reactionEmoji,
          userID: reaction.userID,
        });
      }
      return { data: reaction, msgCode: 'DATA_UPDATED' };
    } catch (error) {
      this.logger.error('Error occurred in PostReactionUseCase ::');
      this.logger.error(error.stack);
      throw new Error('Error occurred in saving reaction.');
    }
  }

  static create(request, response) {
    const useCase = new PostReactionUseCase(
      request,
      response,
      Reaction,
      Comment,
      Reply,
      Memory
    );
    return useCase;
  }
};
