const HttpError = require('standard-http-error');
const BaseUseCase = require('../../BaseUseCase');
const {
  Notification,
  NotificationType,
  NotificationFlag,
} = require('../../../models');

const NotificationTypeEnum = require('../../../common/enumerations/NotificationTypeEnum');
const NotificationFlagEnum = require('../../../common/enumerations/NotificationFlagEnum');
const AppType = require('../../../common/enumerations/AppType');
const {
  mapPostNotificationResponseData,
  mapFriendRequestToDbData,
  mapCommentReplyToDbData,
  mapReactionToDbData,
  mapMemoryShareNotificationToDbData,
} = require('../../../core/notificationUtils');

module.exports = class AddNotificationUseCase extends BaseUseCase {
  constructor(
    request,
    response,
    notification,
    notificationType,
    notificationFlag
  ) {
    super(request, response);
    this.logger = this.logger.getContext('', {
      file: 'AddNotificationUseCase.js',
    });
    this.notification = notification;
    this.notificationType = notificationType;
    this.notificationFlag = notificationFlag;
  }

  async execute() {
    const response = {};
    try {
      const { apptype } = this.request.headers;
      // STEP 1: Validate that the call is internal
      if (apptype != AppType.MicroService) {
        this.logger.error(
          `Error occurred in AddNotificationUseCase :: ${apptype} is not 'MicroService'`
        );
        throw new HttpError(400, this.request.t('INVALID_APP_TYPE'));
      }
      let dbResponse = null;
      const requestBody = this.request.body;
      const { notificationType } = requestBody;

      // STEP 2: check the notification type and create the notification
      switch (notificationType) {
        case NotificationTypeEnum.FriendRequestReceived:
        case NotificationTypeEnum.FriendRequestAccepted: {
          const mappedData = mapFriendRequestToDbData(requestBody);
          // STEP 3: Save the notification in DB with unsent flag
          dbResponse = await this.createNotification(mappedData);
          break;
        }

        case NotificationTypeEnum.CommentOnMemoryAuthor:
        case NotificationTypeEnum.ReplyOnCommentAuthor:
        case NotificationTypeEnum.ReplyOnCommentMemoryAuthor: {
          const mappedData = mapCommentReplyToDbData(requestBody);
          // STEP 3: Save the notification in DB with unsent flag
          dbResponse = await this.createNotification(mappedData);
          break;
        }

        case NotificationTypeEnum.ReactionOnMemoryAuthor: {
          const mappedData = mapReactionToDbData(requestBody);
          dbResponse = await this.createNotification(mappedData);
          break;
        }

        case NotificationTypeEnum.MemorySharedWithUser: {
          const mappedData = mapMemoryShareNotificationToDbData(requestBody);
          dbResponse = await this.createNotification(mappedData);
          break;
        }

        default:
          this.logger.error(
            `Error occurred in AddNotificationUseCase ::  ${notificationType} notificationType is not valid`
          );
          throw new HttpError(400, this.request.t('INVALID_NOTIFICATION_TYPE'));
      }
      response.msgCode = 'NOTIFICATION_CREATED_SUCCESSFULLY';
      response.data = mapPostNotificationResponseData(dbResponse);
    } catch (error) {
      this.logger.error('Error occurred in AddNotificationUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }

    return response;
  }

  async createNotification(notificationMappedForDb) {
    const notification = await this.notification.create(
      notificationMappedForDb
    );
    return notification;
  }

  static create(request, response) {
    return new AddNotificationUseCase(
      request,
      response,
      Notification,
      NotificationType,
      NotificationFlag
    );
  }
};
