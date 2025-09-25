const HttpError = require('standard-http-error');
const BaseUseCase = require('../../../BaseUseCase');
const { Reaction } = require('../../../../models');
const Role = require('../../../../common/enumerations/Role');
const { mapReactionDbResponseData } = require('../../../../core/commentUtils');
const { decodeHashIDToSequenceID } = require('../../../../core/hashidUtils');
const {
  getCachedData,
  setDataIntoCache,
} = require('../../../../core/redisUtils');
const { envData } = require('../../../../config/config');

const { CACHE_PREFIX } = envData;
const redisKey = `${CACHE_PREFIX}-Memories-Reaction`;

module.exports = class GetReactionMemoryUseCase extends BaseUseCase {
  constructor(request, response, reaction) {
    super(request, response);
    this.reaction = reaction;
    this.logger = this.logger.getContext('', {
      file: 'GetReactionMemoryUseCase.js',
    });
  }

  validate(decodeMemoryID) {
    const { memoryID } = this.request.params;
    if (memoryID && !decodeMemoryID.length) {
      throw new HttpError(400, this.request.t('INVALID_MEMORY_ID'));
    }
  }

  async getReactionFromDbForMemory(predicate) {
    try {
      const response = await this.reaction.findAll({
        ...predicate,
      });
      return response;
    } catch (error) {
      this.logger.error('Error occurred in getReactionFromDbForMemory ::');
      this.logger.error(error.stack);
      throw error;
    }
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

  async mapReactionDetails(headers, reactionData) {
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
        mapReactionDbResponseData(result.userResponse, result.reaction)
      );

    return responseData;
  }

  prepareResponseData(responseData) {
    const data = {};
    responseData.forEach((reaction) => {
      if (!data[reaction.reactionEmoji]) {
        data[reaction.reactionEmoji] = {
          reactionEmoji: reaction.reactionEmoji,
          memoryID: reaction.memoryID,
          count: 0,
          user: [],
        };
      }

      // Increment the count for the reactionEmoji
      data[reaction.reactionEmoji].count += 1;

      const user = {
        reactionID: reaction.reactionID,
        userID: reaction.user.id,
        name: `${reaction.user.firstName} ${reaction.user.lastName}`,
        createdAt: reaction.createdAt,
        updatedAt: reaction.updatedAt,
      };

      // Add the user to the array for the specific reactionEmoji
      data[reaction.reactionEmoji].user.push(user);
    });

    return Object.values(data);
  }

  async execute() {
    const { headers } = this.request;
    const { memoryID } = this.request.params;

    const loggedInUser = this.request.user;

    await this.authorize(
      [Role.Alumni, Role.Superadmin, Role.Supervisor],
      loggedInUser,
      headers
    );

    const decodeMemoryID = decodeHashIDToSequenceID(memoryID); // Its output always in array format
    this.validate(decodeMemoryID);
    const [decodedMemoryID] = decodeMemoryID;

    try {
      const predicate = { where: { memory_id: +decodedMemoryID } };
      const reactionData = await this.getReactionFromDbForMemory(predicate);
      const cachedResult = await getCachedData(
        `${redisKey}-${decodedMemoryID}`
      );
      let msgCode = 'DATA_SUCCESS';
      let responseData;
      let response;
      if (cachedResult) {
        response = cachedResult;
      } else {
        if (reactionData && reactionData.length) {
          responseData = await this.mapReactionDetails(headers, reactionData);
          response = this.prepareResponseData(responseData);
        } else {
          msgCode = 'NO_DATA_FOUND';
        }
        await setDataIntoCache(`${redisKey}-${decodedMemoryID}`, response);
      }
      return { data: response, msgCode };
    } catch (error) {
      this.logger.error('Error occurred in GetReactionMemoryUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new GetReactionMemoryUseCase(request, response, Reaction);
    return useCase;
  }
};
