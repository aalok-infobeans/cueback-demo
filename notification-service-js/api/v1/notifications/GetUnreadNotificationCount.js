/* eslint-disable camelcase */
const BaseUseCase = require('../../BaseUseCase');
const Role = require('../../../common/enumerations/Role');
const NotificationFlagEnum = require('../../../common/enumerations/NotificationFlagEnum');
const { Notification } = require('../../../models');

module.exports = class GetUnreadNotificationCount extends BaseUseCase {
  constructor(request, response, notification) {
    super(request, response);
    this.logger = this.logger.getContext('', {
      file: 'GetUnreadNotificationCount.js',
    });
    this.notification = notification;
  }

  async execute() {
    let data = {};
    try {
      const { headers } = this.request;
      const loggedInUser = this.request.user;
      await this.authorize(
        [Role.Alumni, Role.Superadmin, Role.Supervisor],
        loggedInUser,
        headers
      );
      const toUserId = loggedInUser.sub;

      const response = await this.getNotificationsFromDb(toUserId);
      if (response && response != null) {
        data = {
          notificationUnreadCount: response.count,
        };
      }
      return {
        data,
        msgCode: 'DATA_SUCCESS',
      };
    } catch (error) {
      this.logger.error(
        `Error occured in GetUnreadNotificationCount: ${error.message}`
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  async getNotificationsFromDb(toUserId) {
    const dbResponse = await this.notification.findAndCountAll({
      where: {
        to_user_id: toUserId,
        flag_id: [NotificationFlagEnum.Unsent, NotificationFlagEnum.Sent],
      },
    });
    return dbResponse;
  }

  static create(request, response) {
    return new GetUnreadNotificationCount(request, response, Notification);
  }
};
