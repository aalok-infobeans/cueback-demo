/* eslint-disable camelcase */
const BaseUseCase = require('../../../BaseUseCase');
const { FriendInCircle, FriendCircle, Friends } = require('../../../../models');
const Role = require('../../../../common/enumerations/Role');

const {
  mapCreateFriendInCircle,
} = require('../../../../core/friendCircleUtils');

module.exports = class AddFriendIntoCircleUseCase extends BaseUseCase {
  constructor(request, response, friendInCircle, friendCircle, friends) {
    super(request, response);
    this.friendInCircle = friendInCircle;
    this.friendCircle = friendCircle;
    this.friends = friends;
    this.logger = this.logger.getContext('', {
      file: 'AddFriendIntoCircleUseCase.js',
    });
  }

  async execute() {
    const { body } = this.request;
    const mappedData = mapCreateFriendInCircle(body);
    const friendCircleID = mappedData.friend_circle_id;
    const friendID = mappedData.user_id;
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
      const checkFriend = await this.findFriend(userID, friendID);
      const msgCode = 'FRIEND_CIRCLE_OR_CREATOR_NOT_EXIST';
      if (checkFriendCircle && checkFriend) {
        const result = await this.findOrCreateFriendInCircle(
          friendCircleID,
          friendID,
          mappedData
        );
        return { data: result.data, msgCode: result.msgCode };
      }
      return { data, msgCode };
    } catch (error) {
      this.logger.error('Error occurred in AddFriendIntoCircleUseCase ::');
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

  async findFriend(userID, friendID) {
    try {
      const friend = await this.friends.findOne({
        where: { requester_id: userID, requestee_id: friendID, is_approved: 2 },
        raw: true,
      });
      return friend;
    } catch (error) {
      this.logger.error('Error occurred in findFriend::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async findOrCreateFriendInCircle(friendCircleID, friendID, mappedData) {
    try {
      const data = {};
      const [friendInCircleData, isNewEntry] =
        await this.friendInCircle.findOrCreate({
          where: { friend_circle_id: friendCircleID, user_id: friendID },
          defaults: mappedData,
          raw: true,
        });
      let msgCode = 'FRIEND_ALREADY_ADDED_TO_CIRCLE';
      if (isNewEntry) {
        msgCode = 'FRIEND_ADDED_INTO_CIRCLE';
      }
      this.logger.info(
        `Add Friend Into Circle :: ${JSON.stringify(friendInCircleData)}`
      );
      return { data, msgCode };
    } catch (error) {
      this.logger.error('Error occurred in findOrCreateFriendInCircle ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new AddFriendIntoCircleUseCase(
      request,
      response,
      FriendInCircle,
      FriendCircle,
      Friends
    );
    return useCase;
  }
};
