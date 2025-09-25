const { Op } = require('sequelize');
const BaseUseCase = require('../../../BaseUseCase');
const Role = require('../../../../common/enumerations/Role');
const AppType = require('../../../../common/enumerations/AppType');
const Platform = require('../../../../common/enumerations/PlatformType');
const { Comment, Reply, Reaction, Memory } = require('../../../../models');
const {
  decodeHashIDToSequenceID,
  encodeSequenceIDToHashID,
} = require('../../../../core/hashidUtils');
const {
  mapCommentReactionUserDbResponseData,
  mapReplyReactionUserDbResponseData,
  commentMappedData,
  replyMappedData,
} = require('../../../../core/commentUtils');
const {
  getCachedData,
  setDataIntoCache,
} = require('../../../../core/redisUtils');
const { callUserService } = require('../../../../core/serviceCallUtils');
const { envData } = require('../../../../config/config');

const { CACHE_PREFIX, INTERNAL_CALL_USERNAME, INTERNAL_CALL_PASSWORD } =
  envData;
const redisKey = `${CACHE_PREFIX}-Memories-Comment`;

const headersObject = {
  username: INTERNAL_CALL_USERNAME,
  password: INTERNAL_CALL_PASSWORD,
  apptype: AppType.MicroService,
  platform: Platform.Other,
};

module.exports = class GetCommentDetailUsecase extends BaseUseCase {
  constructor(request, response, comment, reply, reaction, memory) {
    super(request, response);
    this.comment = comment;
    this.reply = reply;
    this.reaction = reaction;
    this.memory = memory;
    this.logger = this.logger.getContext('', {
      file: 'GetCommentDetailUsecase.js',
    });
  }

  async getComments(decodedMemoryID, decodedCommentID) {
    const comments = await this.comment.findAll({
      where: {
        id: decodedCommentID,
        memory_id: decodedMemoryID,
      },
      raw: true,
    });
    return comments;
  }

  async getReplies(commentId) {
    const replies = await this.reply.findAll({
      where: {
        comment_id: commentId,
      },
      raw: true,
    });
    return replies;
  }

  async getReactions(items) {
    const reactionIDs = items.map((item) => item.id);
    const reactions = await this.reaction.findAll({
      where: {
        [Op.or]: [
          { memory_id: reactionIDs },
          { comment_id: reactionIDs },
          { reply_id: reactionIDs },
        ],
      },
    });
    return reactions;
  }

  async fetchUserDetails(headersObj, userID) {
    try {
      let userResponse = await super.getUserDetails(headersObj, userID);
      if (userResponse.data && userResponse.data.length) {
        userResponse = {
          id: userResponse.data[0].userID,
          firstName: userResponse.data[0].name.first,
          lastName: userResponse.data[0].name.last,
        };
      }
      return userResponse;
    } catch (error) {
      this.logger.error('Error occurred in fetchUserDetails ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async mapReactionDetails(headers, reactionData, comment) {
    const userPromises = reactionData.map(async (reaction) => {
      const userResponse = await this.fetchUserDetails(
        headers,
        reaction.user_id
      );
      return { userResponse, reaction };
    });

    const results = await Promise.all(userPromises);

    const responseData = results
      .filter((result) => result.userResponse !== null)
      .map((result) =>
        comment === 1
          ? mapCommentReactionUserDbResponseData(
              result.userResponse,
              result.reaction
            )
          : mapReplyReactionUserDbResponseData(
              result.userResponse,
              result.reaction
            )
      );
    return responseData;
  }

  prepareCommentReactionData(responseData, idName) {
    const data = {};

    responseData.forEach((reaction) => {
      // Key is now based on reactionEmoji
      const key = reaction.reactionEmoji;

      if (!data[key]) {
        data[key] = {
          reactionEmoji: reaction.reactionEmoji,
          [idName]: reaction[idName],
          count: 0,
          user: [],
        };
      }

      // Increment the count for the reactionEmoji
      data[key].count += 1;

      const user = {
        reactionID: reaction.reactionID,
        userID: reaction.user.id,
        name: `${reaction.user.firstName} ${reaction.user.lastName}`,
        createdAt: reaction.createdAt,
        updatedAt: reaction.updatedAt,
      };

      // Add the user to the array for the specified reactionEmoji
      data[key].user.push(user);
    });

    return Object.values(data);
  }

  prepareCommentReactionResponseData(responseData) {
    return this.prepareCommentReactionData(responseData, 'commentID');
  }

  prepareReplyReactionResponseData(responseData) {
    return this.prepareCommentReactionData(responseData, 'replyID');
  }

  async execute() {
    try {
      const { headers } = this.request;
      const loggedInUser = this.request.user;
      await this.authorize(
        [Role.Alumni, Role.Superadmin, Role.Supervisor],
        loggedInUser,
        headers
      );
      const { memoryID, commentID } = this.request.params;
      const [decodedMemoryID] = decodeHashIDToSequenceID(memoryID);
      const [decodedCommentID] = decodeHashIDToSequenceID(commentID);
      const comment = await this.getComments(decodedMemoryID, decodedCommentID);
      const commentId = comment.map((comm) => comm.id);
      const replies = await this.getReplies(commentId);
      const reactions = await this.getReactions([...comment, ...replies]);
      const cachedResult = await getCachedData(
        `${redisKey}-${decodedCommentID}`
      );
      let response;
      const getUserEndPoint = '/v1/users/userbyid/';
      headersObject.userid = loggedInUser.sub;
      if (cachedResult) {
        response = cachedResult.response;
      } else {
        const mappedComments = await Promise.all(
          comment.map(async (comm) => {
            // map comment replies
            const commentReplies = replies.filter(
              (reply) => reply.comment_id === comm.id
            );
            const userDetailsObj = await callUserService({
              endPoint: `${getUserEndPoint}${comm.user_id}`,
              headers: headersObject,
            });
            const commentAuthor = commentMappedData(userDetailsObj);
            const finalCommentResponse = {
              commentID: encodeSequenceIDToHashID(comm.id),
              commentText: comment.comment_text,
              author: commentAuthor,
              createdAt: comm.created_at,
              updatedAt: comm.updated_at,
              reactions: [],
              replyCount: commentReplies.length,
              replies: [],
            };

            // map comment reactions
            const commentReactions = reactions.filter(
              (reaction) => reaction.comment_id === comm.id
            );

            if (commentReactions.length > 0) {
              // sending comment parameter as 1 indicating mapping for comment
              const mappedCommentUserResponse = await this.mapReactionDetails(
                headers,
                commentReactions,
                1
              );

              const finalMappedCommentReactionResponseData =
                this.prepareCommentReactionResponseData(
                  mappedCommentUserResponse
                );
              finalCommentResponse.reactions =
                finalMappedCommentReactionResponseData;
            }

            if (commentReplies.length > 0) {
              await Promise.all(
                commentReplies.map(async (reply) => {
                  const userDetailsObject = await callUserService({
                    endPoint: `${getUserEndPoint}${reply.user_id}`,
                    headers: headersObject,
                  });
                  const replyAuthor = replyMappedData(userDetailsObject);
                  const replyObject = {
                    replyID: encodeSequenceIDToHashID(reply.id),
                    replyText: reply.reply_text,
                    author: replyAuthor,
                    createdAt: reply.created_at,
                    updatedAt: reply.updated_at,
                    reactions: [],
                  };
                  const replyReactions = reactions.filter(
                    (reaction) => reaction.reply_id === reply.id
                  );
                  if (replyReactions.length > 0) {
                    // sending comment parameter as 0 indicating mapping for reply
                    const mappedReplyUserResponse =
                      await this.mapReactionDetails(headers, replyReactions, 0);
                    const finalMappedReplyReactionResponseData =
                      this.prepareReplyReactionResponseData(
                        mappedReplyUserResponse
                      );
                    replyObject.reactions =
                      finalMappedReplyReactionResponseData;
                  }
                  finalCommentResponse.replies.push(replyObject);
                })
              );
            }
            return finalCommentResponse;
          })
        );

        // sorting the data to get the latest records on top
        mappedComments.sort(function (a, b) {
          const d = new Date(b.createdAt);
          const c = new Date(a.createdAt);
          return d - c;
        });
        response = {
          memoryID,
          comments: mappedComments,
        };
        await setDataIntoCache(`${redisKey}-${decodedCommentID}`, {
          response,
        });
      }
      return { data: response, msgCode: 'DATA_FETCHED' };
    } catch (error) {
      this.logger.error('Error occurred in GetCommentDetailUsecase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new GetCommentDetailUsecase(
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
