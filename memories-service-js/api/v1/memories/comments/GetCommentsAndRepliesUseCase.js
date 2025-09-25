const { Op } = require('sequelize');
const HttpError = require('standard-http-error');
const BaseUseCase = require('../../../BaseUseCase');
const Role = require('../../../../common/enumerations/Role');
const AppType = require('../../../../common/enumerations/AppType');
const Platform = require('../../../../common/enumerations/PlatformType');
const WhoCanSeeMemory = require('../../../../common/enumerations/WhoCanSeeMemory');
const {
  Comment,
  Reply,
  Reaction,
  Memory,
  MemoryShare,
  MemoryCollaborator,
} = require('../../../../models');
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
  deleteCachedData,
} = require('../../../../core/redisUtils');
const { callUserService } = require('../../../../core/serviceCallUtils');
const { envData } = require('../../../../config/config');

const {
  PAGE_SIZE_LIMIT,
  CACHE_PREFIX,
  INTERNAL_CALL_USERNAME,
  INTERNAL_CALL_PASSWORD,
} = envData;
const redisKey = `${CACHE_PREFIX}-Memories-Comment`;
const generalUtils = require('../../../../core/generalUtils');

const headersObject = {
  username: INTERNAL_CALL_USERNAME,
  password: INTERNAL_CALL_PASSWORD,
  apptype: AppType.MicroService,
  platform: Platform.Other,
};

module.exports = class GetCommentsAndRepliesUseCase extends BaseUseCase {
  constructor(request, response, comment, reply, reaction, memory) {
    super(request, response);
    this.comment = comment;
    this.reply = reply;
    this.reaction = reaction;
    this.memory = memory;
    this.logger = this.logger.getContext('', {
      file: 'GetCommentsAndRepliesUseCase.js',
    });
  }

  async getComments(memoryID, limit, offset) {
    const comments = await this.comment.findAndCountAll({
      limit,
      offset,
      where: {
        memory_id: memoryID,
        is_deleted: false,
      },
      order: [['id', 'DESC']],
    });
    return comments;
  }

  async getReplies(commentIDs) {
    const replies = await this.reply.findAll({
      where: {
        comment_id: commentIDs,
        is_deleted: false,
      },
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

  async validate(memoryID, userID, pageSize) {
    if (pageSize) {
      if (+pageSize > PAGE_SIZE_LIMIT) {
        throw new HttpError(400, this.request.t('LIMIT_PAGESIZE'));
      }
    }
    // check the memory is shared,public and private for the user to show comments and reply
    const memory = await this.memory.findOne({
      where: {
        is_deleted: false,
        id: +memoryID,
        [Op.or]: [
          { '$Memory.owner_id$': userID },
          { '$Memory.whocansee$': WhoCanSeeMemory.Public },
          { '$MemoryShares.user_id$': userID },
          { '$MemoryCollaborators.user_id$': userID },
        ],
      },
      include: [
        {
          model: MemoryShare,
          required: false,
        },
        {
          model: MemoryCollaborator,
          attributes: [],
        },
      ],
    });

    if (!memory) {
      this.logger.error(
        `Error occurred in GetMemoryCommentsAndRepliesUseCase validate :: no memory with memory id : ${memoryID} found`
      );
      throw new Error(`Memory not found`);
    }
    // if (memory.owner_id !== userID) {
    //   this.logger.error(
    //     `Error occurred in GetMemoryCommentsAndRepliesUseCase validate :: user is not the owner of the Memory with memory ID ${memoryID}`
    //   );
    //   throw new Error(`User is not the owner of the memory`);
    // }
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
      if (!data[reaction.reactionEmoji]) {
        data[reaction.reactionEmoji] = {
          reactionEmoji: reaction.reactionEmoji,
          [idName]: reaction[idName],
          count: 0,
          user: [],
        };
      }

      // Increment the count for this reactionEmoji
      data[reaction.reactionEmoji].count += 1;

      const user = {
        reactionID: reaction.reactionID,
        userID: reaction.user.id,
        name: `${reaction.user.firstName} ${reaction.user.lastName}`,
        createdAt: reaction.createdAt,
        updatedAt: reaction.updatedAt,
      };

      // Add the user to the array for this reactionEmoji
      data[reaction.reactionEmoji].user.push(user);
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
      const commentPagingData = {};
      let pagingData;
      const { pageIndex, pageSize } = this.request.query;
      const { memoryID } = this.request.params;
      const { headers } = this.request;
      const loggedInUser = this.request.user;
      const decodedMemoryID = decodeHashIDToSequenceID(memoryID);
      await this.validate(decodedMemoryID, loggedInUser.sub, pageSize);
      const { limit, offset } = generalUtils.getPagination(pageIndex, pageSize);
      await this.authorize(
        [Role.Alumni, Role.Superadmin, Role.Supervisor],
        loggedInUser,
        headers
      );

      const comments = await this.getComments(decodedMemoryID, limit, offset);
      commentPagingData.count = comments.count;
      const commentIDs = comments.rows.map((comment) => comment.id);
      const replies = await this.getReplies(commentIDs);
      const reactions = await this.getReactions([...comments.rows, ...replies]);
      await deleteCachedData(`${redisKey}-${decodedMemoryID}`);
      const cachedResult = await getCachedData(
        `${redisKey}-${decodedMemoryID}`
      );
      let response;
      const getUserEndPoint = '/v1/users/userbyid/';
      headersObject.userid = loggedInUser.sub;
      if (cachedResult) {
        response = cachedResult.response;
      } else {
        const mappedComments = await Promise.all(
          comments.rows.map(async (comment) => {
            // map comment replies
            const commentReplies = replies.filter(
              (reply) => reply.comment_id === comment.id
            );
            const userDetailsObj = await callUserService({
              endPoint: `${getUserEndPoint}${comment.user_id}`,
              headers: headersObject,
            });
            const commentAuthor = commentMappedData(userDetailsObj);
            const finalCommentResponse = {
              commentID: encodeSequenceIDToHashID(comment.id),
              commentText: comment.comment_text,
              author: commentAuthor,
              createdAt: comment.created_at,
              updatedAt: comment.updated_at,
              reactions: [],
              replyCount: commentReplies.length,
              replies: [],
            };

            // map comment reactions
            const commentReactions = reactions.filter(
              (reaction) => reaction.comment_id === comment.id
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
                  // sorting the data to get the latest records on top
                  finalCommentResponse.replies.sort(function (a, b) {
                    const d = new Date(b.createdAt);
                    const c = new Date(a.createdAt);
                    return d - c;
                  });
                })
              );
            }
            return finalCommentResponse;
          })
        );

        commentPagingData.rows = mappedComments;
        pagingData = generalUtils.getPagingData(
          commentPagingData,
          pageIndex,
          limit
        );

        // sorting the data to get the latest records on top
        pagingData.dataItems.sort(function (a, b) {
          const d = new Date(b.createdAt);
          const c = new Date(a.createdAt);
          return d - c;
        });

        response = {
          memoryID,
          comments: pagingData.dataItems,
        };
        await setDataIntoCache(`${redisKey}-${decodedMemoryID}`, {
          response,
        });
      }
      return {
        data: response,
        page: pagingData.page,
        msgCode: 'DATA_FETCHED',
      };
    } catch (error) {
      this.logger.error(
        'Error occurred in GetMemoryCommentsAndRepliesUseCase ::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new GetCommentsAndRepliesUseCase(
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
