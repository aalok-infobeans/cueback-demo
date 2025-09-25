/* eslint-disable camelcase */
const HttpError = require('standard-http-error');
const { Op } = require('sequelize');
const BaseUseCase = require('../../BaseUseCase');
const AppType = require('../../../common/enumerations/AppType');
const { Notification } = require('../../../models');

module.exports = class GetFilteredNotificationsUseCase extends BaseUseCase {
  constructor(request, response, notification) {
    super(request, response);
    this.logger = this.logger.getContext('', {
      file: 'GetFilteredNotificationUseCase.js',
    });
    this.notification = notification;
  }

  async execute() {
    try {
      const { headers } = this.request;
      // STEP 1: Validate that the call is internal
      if (headers.apptype != AppType.MicroService) {
        this.logger.error(
          `Error occurred in       file: 'GetFilteredNotificationUseCase.js',
 :: ${headers.apptype} is not 'MicroService'`
        );
        throw new HttpError(400, this.request.t('INVALID_APP_TYPE'));
      }

      const {
        memoryID = [],
        reactionID = [],
        commentID = [],
        replyID = [],
        notificationType = [],
        notificationFlag = [],
        fromUserID = [],
        toUserID = [],
      } = this.request.body;

      const filters = {};

      if (memoryID.length > 0) {
        filters.memory_id = { [Op.in]: memoryID };
      }
      if (reactionID.length > 0) {
        filters.reaction_id = { [Op.in]: reactionID };
      }
      if (commentID.length > 0) {
        filters.comment_id = { [Op.in]: commentID };
      }
      if (replyID.length > 0) {
        filters.reply_id = { [Op.in]: replyID };
      }
      if (notificationType.length > 0) {
        filters.notification_type_id = { [Op.in]: notificationType };
      }
      if (notificationFlag.length > 0) {
        filters.flag_id = { [Op.in]: notificationFlag };
      }
      if (fromUserID.length > 0) {
        filters.from_user_id = { [Op.in]: fromUserID };
      }
      if (toUserID.length > 0) {
        filters.to_user_id = { [Op.in]: toUserID };
      }

      const notifications = await this.notification.findAll({ where: filters });

      if (notifications && notifications.length) {
        return {
          data: notifications,
          msgCode: 'DATA_SUCCESS',
        };
      }
      return {
        data: {},
        msgCode: 'NO_DATA_FOUND',
      };
    } catch (error) {
      this.logger.error(
        `Error occured in GetFilteredNotificationsUseCase: ${error.message}`
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new GetFilteredNotificationsUseCase(
      request,
      response,
      Notification
    );
    return useCase;
  }
};
