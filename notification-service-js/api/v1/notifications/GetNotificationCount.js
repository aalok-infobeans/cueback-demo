/* eslint-disable camelcase */
const HttpError = require('standard-http-error');
const BaseUseCase = require('../../BaseUseCase');
const AppType = require('../../../common/enumerations/AppType');
const { isNotificationExist } = require('../../../query/rawQuery');
const { Notification } = require('../../../models');

module.exports = class GetNotificationCount extends BaseUseCase {
  constructor(request, response, notification) {
    super(request, response);
    this.logger = this.logger.getContext('', {
      file: 'GetNotificationCount.js',
    });
    this.notification = notification;
  }

  async execute() {
    let data = 0;
    try {
      const { headers } = this.request;
      // STEP 1: Validate that the call is internal
      if (headers.apptype != AppType.MicroService) {
        this.logger.error(
          `Error occurred in GetNotificationCount :: ${headers.apptype} is not 'MicroService'`
        );
        throw new HttpError(400, this.request.t('INVALID_APP_TYPE'));
      }
      const toUserId = headers.userid;
      const response = await this.getNotificationsFromDb(toUserId);
      if (response && response != null) {
        data = {
          notificationCount: response,
        };
      }
      return {
        data,
        msgCode: 'DATA_SUCCESS',
      };
    } catch (error) {
      this.logger.error(
        `Error occured in GetNotificationCount: ${error.message}`
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  async getNotificationsFromDb(toUserId) {
    try {
      const [dbResponse] = await isNotificationExist(toUserId);
      const [notificationCountValue] = Object.values(dbResponse);
      return notificationCountValue;
    } catch (error) {
      this.logger.error('Error occurred in getNotificationsFromDb ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    return new GetNotificationCount(request, response, Notification);
  }
};
