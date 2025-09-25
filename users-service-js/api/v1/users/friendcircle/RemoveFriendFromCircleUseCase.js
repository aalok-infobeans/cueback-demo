/* eslint-disable camelcase */
const BaseUseCase = require('../../../BaseUseCase');
const { FriendCircle, FriendInCircle } = require('../../../../models');
const Role = require('../../../../common/enumerations/Role');

module.exports = class RemoveFriendFromCircleUseCase extends BaseUseCase {
  constructor(request, response, friendCircle, friendInCircle) {
    super(request, response);
    this.friendCircle = friendCircle;
    this.friendInCircle = friendInCircle;
    this.logger = this.logger.getContext('', {
      file: 'RemoveFriendFromCircleUseCase.js',
    });
  }

  async execute() {
    const { friendCircleID, friendID } = this.request.body;
    const data = {};

    const loggedInUser = this.request.user;
    const userID = loggedInUser.sub;
    await this.authorize(
      [Role.Alumni, Role.Superadmin, Role.Supervisor],
      loggedInUser
    );

    try {
      const checkFriendCircle = await this.findFriendCircle(
        friendCircleID,
        userID
      );
      if (!checkFriendCircle) {
        return { data, msgCode: 'FRIEND_CIRCLE_OR_CREATOR_NOT_EXIST' };
      }

      const checkFriendInCircle = await this.findFriend(
        friendCircleID,
        friendID
      );

      let msgCode = 'FRIEND_CIRCLE_OR_CREATOR_NOT_EXIST';
      if (checkFriendInCircle) {
        const removeFriendFromCircleData = await this.removeFriendFromCircle(
          friendCircleID,
          friendID
        );

        if (removeFriendFromCircleData === 1) {
          msgCode = 'FRIEND_REMOVED_FROM_CIRCLE';
        }
        this.logger.info(
          `Remove Friend From Circle :: ${JSON.stringify(
            removeFriendFromCircleData
          )}`
        );
      }
      return { data, msgCode };
    } catch (error) {
      this.logger.error('Error occurred in RemoveFriendFromCircleUseCase::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async findFriendCircle(friendCircleID, userID) {
    try {
      const friendCircle = await this.friendCircle.findOne({
        where: { id: friendCircleID, creator: userID },
        raw: true,
      });
      return friendCircle;
    } catch (error) {
      this.logger.error('Error occurred in findFriendCircle ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async findFriend(friendCircleID, friendID) {
    try {
      const result = await this.friendCircle.findOne({
        where: { id: +friendCircleID },
        attributes: ['id', 'creator'],
        include: [
          {
            model: FriendInCircle,
            where: { friend_circle_id: friendCircleID, user_id: friendID },
            attributes: ['friend_circle_id', 'user_id'],
          },
        ],
        raw: true,
      });
      return result;
    } catch (error) {
      this.logger.error('Error occurred in findFriend::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async removeFriendFromCircle(friendCircleID, friendID) {
    try {
      const result = await this.friendInCircle.destroy({
        where: { friend_circle_id: +friendCircleID, user_id: friendID },
      });
      return result;
    } catch (error) {
      this.logger.error('Error occurred in removeFriendFromCircle::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new RemoveFriendFromCircleUseCase(
      request,
      response,
      FriendCircle,
      FriendInCircle
    );
    return useCase;
  }
};
