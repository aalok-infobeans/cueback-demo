const moment = require('moment');
const HttpError = require('standard-http-error');
const BaseUseCase = require('../../../BaseUseCase');
const Cognito = require('../../../../services/cognito/CognitoAuthControls');
const {
  mapConfirmPasswordData,
  mapUpdateUserPasswordData,
} = require('../../../../core/usersUtils');
const { User } = require('../../../../models');
const { hashPassword } = require('../../../../core/BcryptHashControl');

module.exports = class ConfirmPasswordUseCase extends BaseUseCase {
  constructor(request, response, cognito, user) {
    super(request, response);
    this.cognito = cognito;
    this.user = user;
    this.logger = this.logger.getContext('', {
      file: 'ConfirmPasswordUseCase.js',
    });
  }

  async cognitoResetPassword(mappedData) {
    try {
      const response = await this.cognito.resetUserPasswordByAdmin(mappedData);
      return response;
    } catch (error) {
      this.logger.error('Error occurred in cognitoConfirmPassword ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async checkVerificationCode(userID, verificationCode) {
    try {
      const result = await this.user.findOne({
        where: { cognito_uid: userID, verification_code: verificationCode },
        raw: true,
      });
      return result;
    } catch (error) {
      this.logger.error('Error occurred in fetchRedirectUrl ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async verifyEmail(username) {
    const userData = { sub: username };
    try {
      const result = await this.cognito.verifyEmail(userData);
      return result;
    } catch (error) {
      this.logger.error('Error occurred in verifyEmail ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    let encryptedPassword;
    const { body } = this.request;
    const requestData = mapConfirmPasswordData(body);
    const { email, newPassword, linkExpirationTime, verificationCode } =
      requestData;
    const currentTime = moment(Date.now()).unix();
    if (currentTime > +linkExpirationTime) {
      throw new HttpError(400, this.request.t('LINK_EXPIRED'));
    }
    try {
      const cognitoUser = await this.cognitoGetUserDetails(email);
      encryptedPassword = await hashPassword(newPassword);
      const mappedData = mapUpdateUserPasswordData(
        cognitoUser,
        encryptedPassword
      );
      const userID = mappedData.cognito_uid;
      const isValidRecord = await this.checkVerificationCode(
        userID,
        verificationCode
      );
      if (!isValidRecord) {
        throw new HttpError(400, this.request.t('INVALID_VERIFICATION_CODE'));
      }

      if (isValidRecord && isValidRecord.is_verification_code_used == true) {
        throw new HttpError(
          400,
          this.request.t('VERIFICATION_CODE_ALREADY_USED')
        );
      }

      const result = await this.cognitoResetPassword(requestData);
      if (result) {
        await this.verifyEmail(email);
        const userData = await this.updateUserPassword(mappedData, userID);
        this.logger.info(`User Data :: ${JSON.stringify(userData)}`);
      }
      return { data: result, msgCode: 'PASSWORD_CONFIRMED' };
    } catch (error) {
      this.logger.error('Error occurred in ConfirmPasswordUseCase ::');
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

  async updateUserPassword(mappedData, userID) {
    try {
      const response = await this.user.update(mappedData, {
        where: { cognito_uid: userID },
      });
      return response;
    } catch (error) {
      this.logger.error('Error occurred in updateUserPassword::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new ConfirmPasswordUseCase(
      request,
      response,
      Cognito,
      User
    );
    return useCase;
  }
};
