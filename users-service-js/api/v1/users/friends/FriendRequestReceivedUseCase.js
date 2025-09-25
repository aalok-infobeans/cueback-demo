/* eslint-disable camelcase */
const HttpError = require('standard-http-error');
const BaseUseCase = require('../../../BaseUseCase');
const { Friends, User } = require('../../../../models');
const Role = require('../../../../common/enumerations/Role');
const generalUtils = require('../../../../core/generalUtils');
const { mapUserObjectForFriendList } = require('../../../../core/usersUtils');
const { envData } = require('../../../../config/config');

const { PAGE_SIZE_LIMIT } = envData;

module.exports = class FriendRequestReceivedUseCase extends BaseUseCase {
  constructor(request, response, friends) {
    super(request, response);
    this.friends = friends;
    this.logger = this.logger.getContext('', {
      file: 'FriendRequestReceivedUseCase.js',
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
    const { pageIndex, pageSize } = this.request.query;
    this.validate(pageSize);
    const loggedInUser = this.request.user;
    const uID = loggedInUser.sub;
    await this.authorize(
      [Role.Alumni, Role.Superadmin, Role.Supervisor],
      loggedInUser
    );

    try {
      const { limit, offset } = generalUtils.getPagination(pageIndex, pageSize);
      const resultData = await this.findAllFriendRequestReceive(
        uID,
        limit,
        offset
      );
      usersData = generalUtils.getPagingData(resultData, pageIndex, limit);
      let msgCode = 'NO_FRIEND_REQUEST_RECEIVED';
      if (resultData && resultData.count !== 0) {
        msgCode = 'DATA_SUCCESS';
      }
      this.logger.info(
        `Friend Requests Received :: ${JSON.stringify(resultData)}`
      );
      return {
        data: usersData.dataItems,
        page: usersData.page,
        msgCode,
        count: usersData.page.totalItems,
      };
    } catch (error) {
      this.logger.error('Error occurred in FriendRequestReceivedUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async findAllFriendRequestReceive(uID, limit, offset) {
    try {
      const response = await this.friends.findAndCountAll({
        limit,
        offset,
        distinct: true,
        where: { requestee_id: uID, is_approved: 0 },
        attributes: ['requester_id'],
        include: {
          model: User,
          attributes: [
            'cognito_uid',
            'first_name',
            'last_name',
            'bio',
            'profile_picture',
          ],
        },
      });
      response.rows = await mapUserObjectForFriendList(response);
      return response;
    } catch (error) {
      this.logger.error('Error occurred in findAllFriendRequestReceive ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new FriendRequestReceivedUseCase(
      request,
      response,
      Friends
    );
    return useCase;
  }
};
