/* eslint-disable camelcase */
const BaseUseCase = require('../../../BaseUseCase');
const { FriendCircle } = require('../../../../models');
const Role = require('../../../../common/enumerations/Role');
const {
  mapUpdateFriendCircleData,
} = require('../../../../core/friendCircleUtils');

module.exports = class UpdateFriendCircleUseCase extends BaseUseCase {
  constructor(request, response, friendCircle) {
    super(request, response);
    this.friendCircle = friendCircle;
    this.logger = this.logger.getContext('', {
      file: 'UpdateFriendCircleUseCase.js',
    });
  }

  async execute() {
    const { body } = this.request;
    const loggedInUser = this.request.user;
    const userID = loggedInUser.sub;
    await this.authorize(
      [Role.Alumni, Role.Superadmin, Role.Supervisor],
      loggedInUser
    );
    const mappedData = mapUpdateFriendCircleData(body);
    const { circleID } = this.request.params;

    try {
      const updatedFriendCircleData = await this.updateCircleData(
        mappedData,
        circleID,
        userID
      );
      this.logger.info(
        `Update Friend Circle :: ${JSON.stringify(updatedFriendCircleData)}`
      );
      let msgCode = 'FRIEND_CIRCLE_UPDATED_TO_DB';
      if (updatedFriendCircleData[0] === 0) {
        msgCode = 'RECORD_NOT_FOUND';
      }
      return {
        data: {},
        msgCode,
      };
    } catch (error) {
      this.logger.error('Error occurred in UpdateFriendCircleUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async updateCircleData(mappedData, circleID, userID) {
    try {
      const updateCircleDataResult = await this.friendCircle.update(
        mappedData,
        {
          where: { id: circleID, creator: userID },
        }
      );
      return updateCircleDataResult;
    } catch (error) {
      this.logger.error('Error occurred in updateCircleData ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new UpdateFriendCircleUseCase(
      request,
      response,
      FriendCircle
    );
    return useCase;
  }
};
