/* eslint-disable camelcase */
const BaseUseCase = require('../../../BaseUseCase');
const { FriendCircle, User } = require('../../../../models');
const Role = require('../../../../common/enumerations/Role');
const {
  mapCreateFriendCircle,
  mapCreateFriendCircleResponse,
} = require('../../../../core/friendCircleUtils');

module.exports = class AddFriendCircleUseCase extends BaseUseCase {
  constructor(request, response, friendCircle, user) {
    super(request, response);
    this.friendCircle = friendCircle;
    this.user = user;
    this.logger = this.logger.getContext('', {
      file: 'AddFriendCircleUseCase.js',
    });
  }

  async execute() {
    const { body } = this.request;
    const mappedData = mapCreateFriendCircle(body);
    const loggedInUser = this.request.user;
    const creatorUid = loggedInUser.sub;

    await this.authorize(
      [Role.Alumni, Role.Superadmin, Role.Supervisor],
      loggedInUser
    );

    try {
      mappedData.creator = creatorUid;
      const checkUserExist = await this.findUserByID(creatorUid);
      if (!checkUserExist) {
        return { data: {}, msgCode: 'CREATOR_NOT_EXIST' };
      }
      const friendCircleData = await this.createMapData(mappedData);
      this.logger.info(
        `Add Friend Circle :: ${JSON.stringify(friendCircleData)}`
      );
      const mappedDataObject = mapCreateFriendCircleResponse(friendCircleData);
      return { data: mappedDataObject, msgCode: 'FRIEND_CIRCLE_ADDED_TO_DB' };
    } catch (error) {
      this.logger.error('Error occurred in AddFriendCircleUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async findUserByID(creatorUid) {
    try {
      const checkUserExist = await this.user.findOne({
        where: { cognito_uid: creatorUid },
        attributes: ['cognito_uid'],
        raw: true,
      });
      return checkUserExist;
    } catch (error) {
      this.logger.error('Error occurred in findUserByID ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async createMapData(mappedData) {
    try {
      const mapDataResult = await this.friendCircle.create(mappedData);
      return mapDataResult;
    } catch (error) {
      this.logger.error('Error occurred in createMapData ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new AddFriendCircleUseCase(
      request,
      response,
      FriendCircle,
      User
    );
    return useCase;
  }
};
