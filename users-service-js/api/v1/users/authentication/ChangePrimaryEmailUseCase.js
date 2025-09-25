const moment = require('moment');
const HttpError = require('standard-http-error');
const BaseUseCase = require('../../../BaseUseCase');
const Cognito = require('../../../../services/cognito/CognitoAuthControls');
const EmailTemplateEnum = require('../../../../common/enumerations/EmailTemplateEnum');
const EmailService = require('../../../../services/email/SendGridEmail');
const { deleteCachedData } = require('../../../../core/redisUtils');
const { User } = require('../../../../models');
const { envData } = require('../../../../config/config');

const { CACHE_PREFIX } = envData;
const redisKey = `${CACHE_PREFIX}-Users`;

module.exports = class ChangePrimaryEmailUseCase extends BaseUseCase {
  constructor(request, response, emailService, cognito, user) {
    super(request, response);
    this.emailService = emailService;
    this.cognito = cognito;
    this.user = user;
    this.logger = this.logger.getContext('', {
      file: 'ChangePrimaryEmailUseCase.js',
    });
  }

  validate(userID, uID, userName) {
    if (userID != uID) {
      throw new HttpError(400, this.request.t('UUID_NOT_EXIST'));
    }
    if (userName) {
      throw new HttpError(
        400,
        this.request.t('ACCOUNT_WITH_EMAIL_ALREADY_EXIST')
      );
    }
  }

  async updateChangeEmailRequestStatus(userID, email) {
    try {
      const response = await this.user.update(
        { change_email_request: true, new_email: email },
        {
          where: {
            cognito_uid: userID,
          },
        }
      );
      return response;
    } catch (error) {
      this.logger.error('Error occurred in updateChangeEmailRequestStatus::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    const loggedInUser = this.request.user;
    const userID = loggedInUser.sub;
    const firstName = loggedInUser.given_name;
    const oldEmailId = loggedInUser.email;
    const { emailID } = this.request.body;
    const email = emailID;
    const originHost = this.request.headers.origin;
    try {
      let userName;
      const isAccountExistForNewEmail = await this.cognitoGetUserByEmailId(
        email
      );
      if (
        isAccountExistForNewEmail.Users &&
        isAccountExistForNewEmail.Users.length
      ) {
        userName = isAccountExistForNewEmail.Users[0].Username;
      }
      const cognitoUserDetails = await this.cognitoGetUserDetails(oldEmailId);
      const uID = cognitoUserDetails.Username;
      this.validate(userID, uID, userName);
      const linkExpirationTime = moment(Date.now()).add({ days: 1 }).unix();
      const encryptedToken = btoa(`${userID}:${email}:${linkExpirationTime}`);
      const emailTemplateInfo = {
        template: EmailTemplateEnum.ChangePrimaryEmail,
        validateEmail: `${originHost}/auth/change-primary-email/${encryptedToken}`,
        firstName,
        email,
      };
      await this.emailService.sendMailWithTemplate(
        firstName,
        email,
        'Verify your new email address',
        emailTemplateInfo
      );
      await this.updateChangeEmailRequestStatus(uID, email);
      await deleteCachedData(`${redisKey}-${userID}`);
      const msgCode = 'EMAIL_SENT_ON_NEW_EMAIL_ID';
      return { data: {}, msgCode };
    } catch (error) {
      this.logger.error('Error occurred in ChangePrimaryEmailUseCase ::');
      this.logger.error(error.stack);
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

  async cognitoGetUserByEmailId(email) {
    try {
      const response = await this.cognito.getUserByEmail(email);
      return response;
    } catch (error) {
      this.logger.error('Error occurred in cognitoGetUserDetails::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new ChangePrimaryEmailUseCase(
      request,
      response,
      new EmailService(),
      Cognito,
      User
    );
    return useCase;
  }
};
