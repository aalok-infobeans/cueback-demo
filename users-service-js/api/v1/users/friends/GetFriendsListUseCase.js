/* eslint-disable camelcase */
const { Op } = require('sequelize');
const HttpError = require('standard-http-error');
const BaseUseCase = require('../../../BaseUseCase');
const { Friends, User } = require('../../../../models');
const Role = require('../../../../common/enumerations/Role');
const generalUtils = require('../../../../core/generalUtils');
const {
  mapUserDetailObjectForFriendList,
} = require('../../../../core/usersUtils');
const AppType = require('../../../../common/enumerations/AppType');
const { envData } = require('../../../../config/config');

const { PAGE_SIZE_LIMIT } = envData;

module.exports = class GetFriendsListUseCase extends BaseUseCase {
  constructor(request, response, friends, user) {
    super(request, response);
    this.friends = friends;
    this.user = user;
    this.logger = this.logger.getContext('', {
      file: 'GetFriendsListUseCase.js',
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
    let uID;
    const { pageIndex, pageSize } = this.request.query;
    this.validate(pageSize);
    const { headers } = this.request;
    if (headers.apptype != AppType.MicroService) {
      const loggedInUser = this.request.user;
      uID = loggedInUser.sub;
      await this.authorize(
        [Role.Alumni, Role.Superadmin, Role.Supervisor],
        loggedInUser
      );
    } else {
      // For the internal service call, userid should pass in the request headers
      uID = headers.userid;
    }

    try {
      const userDetailObj = {};
      const { limit, offset } = generalUtils.getPagination(pageIndex, pageSize);
      const result = await this.getAllFriendList(uID, limit, offset);
      userDetailObj.count = result.response.count;
      userDetailObj.rows = await this.getUserDetailsObj(result.usersArrData);
      usersData = generalUtils.getPagingData(userDetailObj, pageIndex, limit);
      const msgCode = 'DATA_SUCCESS';
      // this.logger.info(`Get Friends List :: ${JSON.stringify(userDetailObj)}`);
      return {
        data: usersData.dataItems,
        page: usersData.page,
        msgCode,
        count: usersData.page.totalItems,
      };
    } catch (error) {
      this.logger.error('Error occurred in GetFriendsListUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  // mapToArray will create array of requester_id and requestee_id

  // getAllFriendList will finds records conditionally.

  // And later filter records from the new array and remove logged in user IDs from the result

  async getAllFriendList(uID, limit, offset) {
    try {
      const response = await this.friends.findAndCountAll({
        where: {
          [Op.or]: [{ requester_id: uID }, { requestee_id: uID }],
          is_approved: { [Op.in]: [0, 2] },
        },
        limit,
        offset,
        distinct: true,
        attributes: ['requester_id', 'requestee_id', 'is_approved'],
        raw: true,
      });
      const data = response.rows;
      const usersArrData = data.map((userIdObj) => ({
        userID:
          userIdObj.requester_id === uID
            ? userIdObj.requestee_id
            : userIdObj.requester_id,
        status: userIdObj.is_approved,
      }));

      let index = usersArrData.indexOf(uID);
      while (index !== -1) {
        usersArrData.splice(index, 1);
        index = usersArrData.indexOf(uID);
      }
      return { usersArrData, response };
    } catch (error) {
      this.logger.error('Error occurred in getAllFriendList ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  // getUserDetailsObj will find records for the given user ids and map the result data.

  async getUserDetailsObj(usersArrData) {
    try {
      const userIDs = usersArrData.map((user) => user.userID);
      const response = await this.user.findAndCountAll({
        where: { cognito_uid: userIDs },
        distinct: true,
        order: [['first_name', 'ASC']],
        attributes: [
          'cognito_uid',
          'first_name',
          'last_name',
          'bio',
          'profile_picture',
        ],
        raw: true,
      });

      const result = await mapUserDetailObjectForFriendList(
        response,
        usersArrData
      );
      return result;
    } catch (error) {
      this.logger.error('Error occurred in getUserDetailsObj ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new GetFriendsListUseCase(request, response, Friends, User);
    return useCase;
  }
};
