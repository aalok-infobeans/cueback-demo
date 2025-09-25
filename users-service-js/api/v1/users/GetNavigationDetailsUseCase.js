const { Op } = require('sequelize');
const BaseUseCase = require('../../BaseUseCase');
const Role = require('../../../common/enumerations/Role');
const AppType = require('../../../common/enumerations/AppType');
const Platform = require('../../../common/enumerations/PlatformType');
const { isFriendExist } = require('../../../query/rawQuery');
const { Friends, User } = require('../../../models');
const { envData } = require('../../../config/config');

const { INTERNAL_CALL_USERNAME, INTERNAL_CALL_PASSWORD } = envData;
const { callNotificationService } = require('../../../core/serviceCallUtils');

const headersObj = {
  username: INTERNAL_CALL_USERNAME,
  password: INTERNAL_CALL_PASSWORD,
  apptype: AppType.MicroService,
  platform: Platform.Other,
};

module.exports = class GetNavigationDetailsUseCase extends BaseUseCase {
  constructor(request, response, user, friends) {
    super(request, response);
    this.user = user;
    this.friends = friends;
    this.logger = this.logger.getContext('', {
      file: 'GetNavigationDetailsUseCase.js',
    });
  }

  async getFriendCountData(uID) {
    try {
      const [response] = await isFriendExist(uID);
      const [friendCountValue] = Object.values(response);
      return friendCountValue;
    } catch (error) {
      this.logger.error('Error occurred in getFriendCountData ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async getNotificationCount(userID) {
    try {
      headersObj.userid = userID;
      const headers = headersObj;
      const requestParams = {
        endPoint: '/v1/notifications/notification-count',
        headers,
        methodName: 'GET',
      };
      const notificationResponse = await callNotificationService(requestParams);
      return notificationResponse.data;
    } catch (error) {
      this.logger.error('Error occurred in getNotificationCount ::');
      this.logger.error(error);
      throw error;
    }
  }

  async execute() {
    const loggedInUser = this.request.user;
    await this.authorize(
      [Role.Alumni, Role.Superadmin, Role.Supervisor],
      loggedInUser
    );
    const userID = loggedInUser.sub;
    const navigationDetail = {
      friendTab: false,
      notificationTab: false,
    };
    try {
      const friendCount = await this.getFriendCountData(userID);
      if (friendCount != 0) {
        navigationDetail.friendTab = true;
      }
      const notificationCount = await this.getNotificationCount(userID);
      if (notificationCount && notificationCount.notificationCount != 0) {
        navigationDetail.notificationTab = true;
      }

      return { data: navigationDetail, msgCode: 'DATA_SUCCESS' };
    } catch (error) {
      this.logger.error('Error occurred in GetNavigationDetailsUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new GetNavigationDetailsUseCase(
      request,
      response,
      User,
      Friends
    );
    return useCase;
  }
};
