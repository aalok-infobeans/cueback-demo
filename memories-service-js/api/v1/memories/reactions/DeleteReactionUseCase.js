const HttpError = require('standard-http-error');
const BaseUseCase = require('../../../BaseUseCase');
const { Reaction } = require('../../../../models');
const Role = require('../../../../common/enumerations/Role');
const { decodeHashIDToSequenceID } = require('../../../../core/hashidUtils');
const { deleteCachedData } = require('../../../../core/redisUtils');
const {
  mapReactionDbResponseData,
  deleteNotificationOnDeleteReaction,
} = require('../../../../core/reactionUtils');
const { envData } = require('../../../../config/config');

const { CACHE_PREFIX } = envData;
const redisKey = `${CACHE_PREFIX}-Memories-Reaction`;

module.exports = class DeleteReactionUseCase extends BaseUseCase {
  constructor(request, response, reaction) {
    super(request, response);
    this.reaction = reaction;
    this.logger = this.logger.getContext('', {
      file: 'DeleteReactionUseCase.js',
    });
  }

  validate(decodeReactionID) {
    const { reactionID } = this.request.params;
    if (reactionID && !decodeReactionID.length) {
      throw new HttpError(400, this.request.t('INVALID_REACTION_ID'));
    }
  }

  async findReaction(reactionID, userID) {
    try {
      const isReaction = await this.reaction.findOne({
        where: { id: +reactionID, user_id: userID },
      });
      return isReaction;
    } catch (error) {
      this.logger.error(
        'Error occurred in findReaction of DeleteReactionUseCase::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    const { headers } = this.request;
    const { reactionID } = this.request.params;

    const loggedInUser = this.request.user;

    await this.authorize(
      [Role.Alumni, Role.Superadmin, Role.Supervisor],
      loggedInUser,
      headers
    );
    let msgCode;
    const userID = loggedInUser.sub;

    const decodeReactionID = decodeHashIDToSequenceID(reactionID); // Its output always in array format
    this.validate(decodeReactionID);
    const [decodedReactionID] = decodeReactionID;
    try {
      const isReaction = await this.findReaction(decodedReactionID, userID);

      if (isReaction) {
        const result = await this.reaction.destroy({
          where: { id: +decodedReactionID, user_id: userID },
        });
        if (result === 0) {
          msgCode = 'NOT_FOUND';
        } else {
          // if the reaction is deleted successfully, we need to delete the associated notification too.
          msgCode = 'REACTION_DELETED';
          await deleteNotificationOnDeleteReaction(reactionID);
        }
        const { associatedMemoryID } = mapReactionDbResponseData(isReaction);
        await deleteCachedData(`${redisKey}-${associatedMemoryID}`);
      } else {
        msgCode = 'NOT_FOUND';
      }

      return { data: {}, msgCode };
    } catch (error) {
      this.logger.error('Error occurred in DeleteReactionUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new DeleteReactionUseCase(request, response, Reaction);
    return useCase;
  }
};
