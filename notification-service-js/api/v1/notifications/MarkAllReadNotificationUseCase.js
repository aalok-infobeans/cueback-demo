const { Op } = require('sequelize');
const BaseUseCase = require('../../BaseUseCase');
const { Notification } = require('../../../models');
const Role = require('../../../common/enumerations/Role');
const NotificationFlagEnum = require('../../../common/enumerations/NotificationFlagEnum');

module.exports = class MarkAllReadNotificationUseCase extends BaseUseCase {
  constructor(request, response, notification) {
    super(request, response);
    this.logger = this.logger.getContext('', {
      file: 'MarkAllReadNotificationUseCase.js',
    });
    this.notification = notification;
  }

  async updateNotification(userID) {
    try {
      await this.notification.update(
        { flag_id: NotificationFlagEnum.Read },
        {
          where: {
            flag_id: NotificationFlagEnum.Sent,
            [Op.or]: [{ from_user_id: userID }, { to_user_id: userID }],
          },
        }
      );
    } catch (error) {
      this.logger.error('Error occurred in updateNotification ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    try {
      const { headers } = this.request;

      const loggedInUser = this.request.user;
      const userID = loggedInUser.sub;
      await this.authorize(
        [Role.Alumni, Role.Superadmin, Role.Supervisor],
        loggedInUser,
        headers
      );

      // Perform the update operation based on the userID
      await this.updateNotification(userID);

      const msgCode = 'MARK_AS_READ_DONE_SUCCESSFULLY';
      return { msgCode };
    } catch (error) {
      this.logger.error('Error occurred in MarkAllReadNotificationUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    return new MarkAllReadNotificationUseCase(request, response, Notification);
  }
};
