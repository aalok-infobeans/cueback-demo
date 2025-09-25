const moment = require('moment');
const BaseUseCase = require('../../../BaseUseCase');
const Cognito = require('../../../../services/cognito/CognitoAuthControls');
const EmailTemplateEnum = require('../../../../common/enumerations/EmailTemplateEnum');
const EmailService = require('../../../../services/email/SendgridEmailByDynamicTemplate');
const { User } = require('../../../../models');
const { envData } = require('../../../../config/config');

const { WEBAPP_BASE_URL } = envData;

const {
  mapResendConfirmEmail,
  mapResendActivationEmailData,
} = require('../../../../core/usersUtils');
const UserStatusType = require('../../../../common/enumerations/UserStatusType');
const Notification = require('../../../../common/enumerations/Notification');

module.exports = class ResendActivationEmailUseCase extends BaseUseCase {
  constructor(request, response, emailService, cognito, user) {
    super(request, response);
    this.emailService = emailService;
    this.cognito = cognito;
    this.user = user;
    this.logger = this.logger.getContext('', {
      file: 'ResendActivationEmailUseCase.js',
    });
  }

  async execute() {
    const { body } = this.request;
    const mappedData = mapResendConfirmEmail(body);
    const { email } = mappedData;
    let originHost = this.request.headers.origin;
    if (originHost.includes('capacitor')) {
      originHost = WEBAPP_BASE_URL;
    }
    try {
      const cognitoUserDetails = await this.getUserActivationStatusFromDb(
        email
      );
      const uID = cognitoUserDetails.cognito_uid;
      const isConfirmedUser = cognitoUserDetails;
      let msgCode = 'ALREADY_CONFIRMED_USER';
      if (
        isConfirmedUser.status === UserStatusType.ActiveWithLimitedAccess ||
        isConfirmedUser.status === UserStatusType.InActive
      ) {
        const linkExpirationTime = moment(Date.now()).add({ days: 1 }).unix();
        const encryptedToken = btoa(`${uID}:${linkExpirationTime}`);
        const emailTemplateInfo = {
          templateID: Notification.AccountActivationEmailByPostMark,
          data: {
            action_url: `${originHost}/auth/verify-account/${encryptedToken}`,
            verification_url: `${originHost}/auth/verify-account/${encryptedToken}`,
          },
        };
        const firstName = cognitoUserDetails.first_name;
        await this.emailService.sendDynamicEmailByPostmark(
          firstName,
          email,
          emailTemplateInfo
        );
        msgCode = 'RESEND_ACTIVATION_EMAIL';
      }
      return { data: {}, msgCode };
    } catch (error) {
      this.logger.error('Error occurred in ResendActivationEmailUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async getUserActivationStatusFromDb(email) {
    try {
      const userData = await this.user.findOne({
        where: { primary_email: email },
        raw: true,
        attributes: ['cognito_uid', 'status', 'primary_email', 'first_name'],
      });

      return userData;
    } catch (error) {
      this.logger.error('Error occurred in getUserActivationStatusFromDb ::');
      this.logger.error(error);
      throw error;
    }
  }

  async cognitoGetUserDetails(email) {
    try {
      const response = await this.cognito.getUserDetails(email);
      return response;
    } catch (error) {
      this.logger.error('Error occurred in cognitoGetUserDetails::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new ResendActivationEmailUseCase(
      request,
      response,
      new EmailService(),
      Cognito,
      User
    );
    return useCase;
  }
};
