/* eslint-disable camelcase */
const { Op } = require('sequelize');
const HttpError = require('standard-http-error');
const BaseUseCase = require('../../../BaseUseCase');
const { Friends, User } = require('../../../../models');
const Role = require('../../../../common/enumerations/Role');
const {
  mapUserDetailObjectForFriendList,
} = require('../../../../core/usersUtils');

module.exports = class SearchFriendUseCase extends BaseUseCase {
  constructor(request, response, friends, user) {
    super(request, response);
    this.friends = friends;
    this.user = user;
    this.logger = this.logger.getContext('', {
      file: 'SearchFriendUseCase.js',
    });
  }

  validate(searchTerm) {
    if (!searchTerm) {
      throw new HttpError(
        400,
        this.request.t('SEARCH_TERM_SOULD_NOT_BE_EMPTY')
      );
    }
  }

  async execute() {
    let friendsData;
    let searchCount;
    const { searchTerm } = this.request.query;
    this.validate(searchTerm);
    const loggedInUser = this.request.user;
    const uID = loggedInUser.sub;
    await this.authorize(
      [Role.Alumni, Role.Superadmin, Role.Supervisor],
      loggedInUser
    );
    try {
      const result = await this.getAllFriendList(uID);
      const userDetailObj = await this.getUserDetailsObj(
        result.usersArrData,
        searchTerm
      );
      if (userDetailObj && userDetailObj != null) {
        const { mappedData, userResultData } = userDetailObj;
        friendsData = mappedData;
        searchCount = userResultData.count;
      }
      const msgCode = 'DATA_SUCCESS';
      this.logger.info(
        `Search Friends Api :: ${JSON.stringify(userDetailObj)}`
      );
      return {
        data: friendsData,
        msgCode,
        count: searchCount,
      };
    } catch (error) {
      this.logger.error('Error occurred in SearchFriendUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  // mapToArray will create array of requester_id and requestee_id

  async mapToArray(data) {
    let usersID = [];
    data.forEach(function (userIdObj) {
      usersID = [...usersID, userIdObj.requester_id, userIdObj.requestee_id];
    });
    return usersID;
  }

  async getAllFriendList(uID) {
    try {
      const response = await this.friends.findAndCountAll({
        where: {
          [Op.or]: [{ requester_id: uID }, { requestee_id: uID }],
          is_approved: 2,
        },
        distinct: true,
        attributes: ['requester_id', 'requestee_id'],
        raw: true,
      });
      const data = response.rows;
      const usersArrData = await this.mapToArray(data);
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

  async getUserDetailsObj(usersArrData, searchTerm) {
    const searchRecord = searchTerm.trim().split(' ');
    try {
      let predicate = { where: { cognito_uid: usersArrData } };
      if (searchTerm) {
        predicate = {
          where: {
            [Op.or]: [
              { first_name: { [Op.like]: `%${searchTerm.trim()}%` } },
              { last_name: { [Op.like]: `%${searchTerm.trim()}%` } },
              {
                [Op.and]: [
                  { first_name: { [Op.like]: `%${searchRecord[0]}%` } },
                  { last_name: { [Op.like]: `%${searchRecord[1]}%` } },
                ],
              },
            ],
            cognito_uid: usersArrData,
          },
        };
      }
      const userResultData = await this.user.findAndCountAll({
        distinct: true,
        ...predicate,
        attributes: [
          'cognito_uid',
          'first_name',
          'last_name',
          'bio',
          'profile_picture',
        ],
        raw: true,
      });
      const mappedData = await mapUserDetailObjectForFriendList(userResultData);
      return { mappedData, userResultData };
    } catch (error) {
      this.logger.error('Error occurred in getUserDetailsObj ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new SearchFriendUseCase(request, response, Friends, User);
    return useCase;
  }
};
