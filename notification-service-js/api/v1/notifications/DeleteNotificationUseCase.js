const HttpError = require('standard-http-error');
const BaseUseCase = require('../../BaseUseCase');
const { Notification } = require('../../../models');
const AppType = require('../../../common/enumerations/AppType');
const { decodeHashIDToSequenceIDNumber } = require('../../../core/hashidUtils');

module.exports = class DeleteNotificationUseCase extends BaseUseCase {
  constructor(request, response, notification) {
    super(request, response);
    this.notification = notification;
    this.logger = this.logger.getContext('', {
      file: 'DeleteNotificationUseCase.js',
    });
  }

  async execute() {
    const response = {};
    let msgCode = 'NOTIFICATION_NOT_FOUND';
    const { apptype } = this.request.headers;
    // STEP 1: the call should be internal
    try {
      if (apptype != AppType.MicroService) {
        this.logger.error(
          `Error occurred in AddNotificationUseCase :: ${apptype} is not 'MicroService'`
        );
        throw new HttpError(400, this.request.t('INVALID_APP_TYPE'));
      }

      const requestBody = this.request.body;
      const { reactionID, commentID, replyID } = requestBody;
      let isNotificationDeleted = 0;
      if (reactionID) {
        this.logger.info(
          `Attempting to delete notification with reaction id : ${reactionID}`
        );
        const decodedReactionID = decodeHashIDToSequenceIDNumber(reactionID);
        // delete the notification associated with the deleted reaction.
        isNotificationDeleted = await this.notification.destroy({
          where: { reaction_id: +decodedReactionID },
        });
      }
      if (isNotificationDeleted > 0) {
        msgCode = 'NOTIFICATION_DELETED_SUCCESSFULLY';
        this.logger.info(`Notification deleted successfully`);
      }
    } catch (error) {
      this.logger.error('Error occurred in DeleteNotificationUseCase :: ');
      this.logger.error(error.message);
      this.logger.error(error.stack);
    }
    response.msgCode = msgCode;
    return response;
  }

  static create(request, response) {
    return new DeleteNotificationUseCase(request, response, Notification);
  }
};
