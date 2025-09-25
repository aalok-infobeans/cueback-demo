const HttpError = require('standard-http-error');
const BaseUseCase = require('../../BaseUseCase');
const {
  Notification,
  NotificationType,
  NotificationFlag,
} = require('../../../models');
const Role = require('../../../common/enumerations/Role');
const AppType = require('../../../common/enumerations/AppType');
const { decodeHashIDToSequenceID } = require('../../../core/hashidUtils');

module.exports = class UpdateNotificationUseCase extends BaseUseCase {
  constructor(
    request,
    response,
    notification,
    notificationType,
    notificationFlag
  ) {
    super(request, response);
    this.logger = this.logger.getContext('', {
      file: 'UpdateNotificationUseCase.js',
    });
    this.notification = notification;
    this.notificationType = notificationType;
    this.notificationFlag = notificationFlag;
  }

  async updateNotification(notificationId, updatedData) {
    const notification = await Notification.findOne({
      where: { id: notificationId },
    });
    if (!notification) {
      return null; // Notification not found
    }

    await notification.update(updatedData);
    return notification;
  }

  async findNotifications(userID, decodedNotificationID) {
    try {
      const result = await Notification.findAll({
        where: {
          to_user_id: userID,
          id: decodedNotificationID,
        },
        attributes: ['id'],
        raw: true,
      });
      return result;
    } catch (error) {
      this.logger.error('Error occurred in findNotifications::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  validate(decodedNotificationID) {
    if (!decodedNotificationID.length) {
      throw new HttpError(400, this.request.t('INVALID_NOTIFICATION_ID'));
    }
  }

  async execute() {
    const response = {};
    try {
      let userID;
      const { headers } = this.request;
      if (headers.apptype != AppType.MicroService) {
        const loggedInUser = this.request.user;
        userID = loggedInUser.sub;
        await this.authorize(
          [Role.Alumni, Role.Superadmin, Role.Supervisor],
          loggedInUser,
          headers
        );
      } else {
        userID = headers.userid;
      }

      const { notificationType, notificationMailStatus, notificationFlagId } =
        this.request.body;
      const { notificationID } = this.request.params;
      const decodeNotificationID = decodeHashIDToSequenceID(notificationID);
      const [decodedNotificationID] = decodeNotificationID;
      this.validate(decodeNotificationID);
      const isNotificationExist = await this.findNotifications(
        userID,
        decodedNotificationID
      );
      if (!isNotificationExist.length) {
        throw new HttpError(400, this.request.t('INVALID_NOTIFICATION_ID'));
      }

      // STEP 2: Update the notification in the database
      const updatedData = {};
      if (notificationMailStatus !== undefined) {
        updatedData.mail_status = notificationMailStatus;
      }
      if (notificationFlagId !== undefined) {
        updatedData.flag_id = notificationFlagId;
      }

      if (notificationType !== undefined) {
        updatedData.notification_type_id = notificationType;
      }

      // Perform the update operation based on the notificationId
      const dbResponse = await this.updateNotification(
        decodedNotificationID,
        updatedData
      );
      if (dbResponse === null) {
        throw new HttpError(404, this.request.t('NOTIFICATION_NOT_FOUND'));
      }

      response.msgCode = 'NOTIFICATION_UPDATED_SUCCESSFULLY';
    } catch (error) {
      this.logger.error('Error occurred in UpdateNotificationUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }

    return response;
  }

  static create(request, response) {
    return new UpdateNotificationUseCase(
      request,
      response,
      Notification,
      NotificationType,
      NotificationFlag
    );
  }
};
