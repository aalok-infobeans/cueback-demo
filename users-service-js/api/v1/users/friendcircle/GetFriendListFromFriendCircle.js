/* eslint-disable camelcase */
const HttpError = require('standard-http-error');
const BaseUseCase = require('../../../BaseUseCase');
const { FriendInCircle, User, FriendCircle } = require('../../../../models');
const generalUtils = require('../../../../core/generalUtils');
const Role = require('../../../../common/enumerations/Role');
const { mapUserObjectForFriendList } = require('../../../../core/usersUtils');
const AppType = require('../../../../common/enumerations/AppType');
const { envData } = require('../../../../config/config');

const { PAGE_SIZE_LIMIT } = envData;

module.exports = class GetFriendListFromFriendCircle extends BaseUseCase {
  constructor(request, response, friendInCircle, user, friendCircle) {
    super(request, response);
    this.friendInCircle = friendInCircle;
    this.user = user;
    this.friendCircle = friendCircle;
    this.logger = this.logger.getContext('', {
      file: 'GetFriendListFromFriendCircle.js',
    });
  }

  validate(pageSize) {
    if (pageSize) {
      if (+pageSize > PAGE_SIZE_LIMIT) {
        throw new HttpError(400, this.request.t('LIMIT_PAGESIZE'));
      }
    }
  }

  async execute() {
    let usersData;
    let userID;
    const { pageIndex, pageSize } = this.request.query;
    const { headers } = this.request;
    this.validate(pageSize);
    const { circleID } = this.request.params;
    const predicate = {};
    if (circleID) {
      predicate.where = {
        friend_circle_id: circleID,
      };
    }
    if (headers.apptype != AppType.MicroService) {
      const loggedInUser = this.request.user;
      userID = loggedInUser.sub;
      await this.authorize(
        [Role.Alumni, Role.Superadmin, Role.Supervisor],
        loggedInUser
      );
    } else {
      // For the internal service call, userid should pass in the request headers
      userID = headers.userid;
    }

    try {
      const checkFriendCircle = await this.findCircle(circleID, userID);
      if (!checkFriendCircle) {
        return { data: {}, msgCode: 'FRIEND_CIRCLE_OR_CREATOR_NOT_EXIST' };
      }
      const { limit, offset } = generalUtils.getPagination(pageIndex, pageSize);
      let msgCode;
      const getFriendCircleData = await this.findFriendCircle(
        limit,
        offset,
        predicate
      );
      usersData = generalUtils.getPagingData(
        getFriendCircleData,
        pageIndex,
        limit
      );
      const responseData = usersData.dataItems;
      this.logger.info(
        `Get List of friend from a Friend Circle :: ${JSON.stringify(
          responseData
        )}`
      );
      if (responseData && responseData.length) {
        msgCode = 'DATA_SUCCESS';
      } else {
        msgCode = 'NO_DATA_FOUND';
      }
      return {
        data: responseData,
        page: usersData.page,
        msgCode,
      };
    } catch (error) {
      this.logger.error('Error occurred in GetFriendListFromFriendCircle ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async findCircle(friendCircleID, userID) {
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

  async findFriendCircle(limit, offset, predicate) {
    try {
      const response = await this.friendInCircle.findAndCountAll({
        limit,
        offset,
        distinct: true,
        ...predicate,
        attributes: ['friend_circle_id'],
        include: [
          {
            model: User,
            attributes: [
              'cognito_uid',
              'first_name',
              'middle_name',
              'last_name',
              'bio',
              'profile_picture',
            ],
          },
        ],
      });

      response.rows = mapUserObjectForFriendList(response);
      return response;
    } catch (error) {
      this.logger.error('Error occurred in findFriendCircle ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new GetFriendListFromFriendCircle(
      request,
      response,
      FriendInCircle,
      User,
      FriendCircle
    );
    return useCase;
  }
};
