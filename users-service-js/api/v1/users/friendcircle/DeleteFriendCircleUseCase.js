/* eslint-disable camelcase */
const BaseUseCase = require('../../../BaseUseCase');
const { FriendCircle, FriendInCircle } = require('../../../../models');
const Role = require('../../../../common/enumerations/Role');
const db = require('../../../../models');

module.exports = class DeleteFriendCircleUseCase extends BaseUseCase {
  constructor(request, response, friendCircle, friendInCircle) {
    super(request, response);
    this.friendCircle = friendCircle;
    this.friendInCircle = friendInCircle;
    this.logger = this.logger.getContext('', {
      file: 'DeleteFriendCircleUseCase.js',
    });
  }

  async execute() {
    let msgCode;
    const { circleID } = this.request.params;
    const loggedInUser = this.request.user;
    const userID = loggedInUser.sub;
    await this.authorize(
      [Role.Alumni, Role.Superadmin, Role.Supervisor],
      loggedInUser
    );
    try {
      const result = await db.sequelize.transaction(async (t) => {
        const deletedFriendCircle = await this.deleteFriendCircle(
          t,
          circleID,
          userID
        );
        const deletedFriendsFromFriendCircle =
          await this.deleteFriendsFromFriendCircle(t, circleID);
        msgCode = this.updateMessageCode(
          deletedFriendCircle,
          deletedFriendsFromFriendCircle
        );
        return { msgCode };
      });
      return { data: {}, msgCode: result.msgCode };
    } catch (error) {
      this.logger.error('Error occurred in DeleteFriendCircleUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async deleteFriendCircle(t, circleID, userID) {
    try {
      const result = await this.friendCircle.destroy({
        where: { id: +circleID, creator: userID },
        transaction: t,
      });
      return result;
    } catch (error) {
      this.logger.error('Error occurred in deleteFriendCircle ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async deleteFriendsFromFriendCircle(t, circleID) {
    try {
      const result = await this.friendInCircle.destroy({
        where: { id: +circleID },
        transaction: t,
      });
      return result;
    } catch (error) {
      this.logger.error('Error occurred in deleteFriendsFromFriendCircle ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  updateMessageCode(deletedFriendCircle, deletedFriendsFromFriendCircle) {
    let msgCode = 'FRIEND_CIRCLE_DELETED';
    if (deletedFriendCircle === 0) {
      msgCode = 'RECORD_NOT_FOUND';
    }
    this.logger.info(
      `Delete Friend Circle :: ${JSON.stringify(
        deletedFriendCircle,
        deletedFriendsFromFriendCircle
      )}`
    );
    return msgCode;
  }

  static create(request, response) {
    const useCase = new DeleteFriendCircleUseCase(
      request,
      response,
      FriendCircle,
      FriendInCircle
    );
    return useCase;
  }
};
