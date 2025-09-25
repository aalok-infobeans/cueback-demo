const moment = require('moment');
const Platform = require('../../../../common/enumerations/PlatformType');
const BaseUseCase = require('../../../BaseUseCase');
const Cognito = require('../../../../services/cognito/CognitoAuthControls');
const EmailTemplateEnum = require('../../../../common/enumerations/EmailTemplateEnum');
const EmailService = require('../../../../services/email/SendGridEmail');
const { User } = require('../../../../models');
const { mapForgotPasswordData } = require('../../../../core/usersUtils');
const { envData } = require('../../../../config/config');

const { WEBAPP_BASE_URL } = envData;
module.exports = class ForgotPasswordUseCase extends BaseUseCase {
  constructor(request, response, cognito, emailService, user) {
    super(request, response);
    this.cognito = cognito;
    this.emailService = emailService;
    this.user = user;
    this.logger = this.logger.getContext('', {
      file: 'ForgotPasswordUseCase.js',
    });
  }

  async updateVerificationCode(verificationCode, userID) {
    try {
      const response = await this.user.update(
        {
          verification_code: verificationCode,
          is_verification_code_used: false,
        },
        {
          where: { cognito_uid: userID },
        }
      );

      return response;
    } catch (error) {
      this.logger.error('Error occurred in updateUserPassword::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    const { platform, origin } = this.request.headers;
    let originHost = origin;
    // fall back to the base url in case the incoming request is from mobile
    if (platform == Platform.Andriod || platform == Platform.iOS) {
      originHost = WEBAPP_BASE_URL;
    }
    const { body } = this.request;
    const requestData = mapForgotPasswordData(body);
    const { email } = requestData;
    try {
      const cognitoUserDetails = await this.cognitoGetUserDetails(email);
      const uID = cognitoUserDetails.Username;
      const linkExpirationTime = moment(Date.now()).add({ hours: 1 }).unix();
      const verificationCode = Math.floor(100000 + Math.random() * 900000);
      const encryptedToken = btoa(
        `${email}:${linkExpirationTime}:${verificationCode}`
      );
      const emailTemplateInfo = {
        template: EmailTemplateEnum.ForgotPassword,
        resetPasswordLink: `${originHost}/auth/reset-password/${encryptedToken}`,
        firstName: null,
        email,
      };

      await this.emailService.sendMailWithTemplate(
        null,
        email,
        'Reset Password',
        emailTemplateInfo
      );
      const userData = await this.updateVerificationCode(verificationCode, uID);
      this.logger.info(`User Data :: ${JSON.stringify(userData)}`);
      return { data: {}, msgCode: 'RESET_PASSWORD_EMAIL_SENT' };
    } catch (error) {
      this.logger.error('Error occurred in ForgotPasswordUseCase ::');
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

  static create(request, response) {
    const useCase = new ForgotPasswordUseCase(
      request,
      response,
      Cognito,
      new EmailService(),
      User
    );
    return useCase;
  }
};
