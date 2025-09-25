/* eslint-disable camelcase */
const HttpError = require('standard-http-error');
const BaseUseCase = require('../../BaseUseCase');
const NotificationType = require('../../../common/enumerations/NotificationType');
const {
  removeUserFromUnsubscribeGroup,
} = require('../../../core/serviceCallUtils');

const { envData } = require('../../../config/config');

const {
  PROMPT_RECOMMENDATION_UNSUBSCRIBE_GROUP_ID,
  WRITING_REMINDERS_UNSUBSCRIBE_GROUP_ID,
} = envData;
module.exports = class RemoveUserFromUnsubscribeGroupUseCase extends (
  BaseUseCase
) {
  constructor(request, response) {
    super(request, response);
    this.logger = this.logger.getContext('', {
      file: 'RemoveUserFromUnsubscribeGroupUseCase.js',
    });
  }

  validate(emailID, loggedInUserEmail) {
    if (emailID !== loggedInUserEmail) {
      throw new HttpError(400, this.request.t('EMAILID_MISMATCH'));
    }
  }

  async execute() {
    const { body } = this.request;
    const { emailID, notificationName } = body;
    const loggedInUser = this.request.user;
    const loggedInUserEmail = loggedInUser.email;
    this.validate(emailID, loggedInUserEmail);
    let groupID;
    if (notificationName == NotificationType.WritingReminder) {
      groupID = +WRITING_REMINDERS_UNSUBSCRIBE_GROUP_ID;
    } else if (notificationName == NotificationType.PromptRecommendation) {
      groupID = +PROMPT_RECOMMENDATION_UNSUBSCRIBE_GROUP_ID;
    }
    const reqObj = {
      email: emailID,
      groupID,
    };
    let msgCode;
    try {
      const result = await removeUserFromUnsubscribeGroup(reqObj);
      if (result && result == 204) {
        msgCode = 'USER_REMOVE_FROM_UNSUBSCRIBE_GROUP';
      }
      return {
        data: result,
        msgCode,
      };
    } catch (error) {
      this.logger.error(
        ' Error occurred in the RemoveUserFromUnsubscribeGroupUseCase ::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new RemoveUserFromUnsubscribeGroupUseCase(
      request,
      response
    );
    return useCase;
  }
};
