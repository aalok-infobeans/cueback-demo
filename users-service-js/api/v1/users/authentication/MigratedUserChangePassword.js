const HttpError = require('standard-http-error');
const BaseUseCase = require('../../../BaseUseCase');
const Cognito = require('../../../../services/cognito/CognitoAuthControls');
const { User } = require('../../../../models');
const {
  mapResetPasswordForMigratedUser,
  mapUserPasswordData,
  mapSignInDataForMigratedUser,
} = require('../../../../core/usersUtils');
const { verifyCsrfToken } = require('../../../../core/serviceCallUtils');
const { hashPassword } = require('../../../../core/BcryptHashControl');

module.exports = class MigratedUserChangePassword extends BaseUseCase {
  constructor(request, response, cognito, user) {
    super(request, response);
    this.cognito = cognito;
    this.user = user;
    this.logger = this.logger.getContext('', {
      file: 'MigratedUserChangePassword.js',
    });
  }

  validate(requestData, isUserMigrated) {
    const { isMigrated } = requestData;
    // eslint-disable-next-line security/detect-possible-timing-attacks
    if (isMigrated === true && !!isUserMigrated === false) {
      throw new HttpError(400, this.request.t('NOT_MIGRATED_USER'));
    }
    if (isMigrated === false && !!isUserMigrated === true) {
      throw new HttpError(400, this.request.t('MIGRATED_USER'));
    }
  }

  async cognitoResetPassword(requestData) {
    try {
      const response = await this.cognito.resetPassword(requestData);
      return response;
    } catch (error) {
      this.logger.error('Error occurred in cognitoResetPassword ::');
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

  async findUser(email) {
    try {
      const userDetailObj = await this.user.findOne({
        where: { primary_email: email },
        attributes: ['is_migrated', 'cognito_uid'],
        raw: true,
      });
      return userDetailObj;
    } catch (error) {
      this.logger.error('Error occurred in findUser ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async cognitoSignIn(mappedData) {
    try {
      const response = await this.cognito.signIn(mappedData);
      return response;
    } catch (error) {
      this.logger.error('Error occurred in cognitoSignIn::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async getUserDetails(userID) {
    try {
      await this.user.increment(
        { login_count: 1 },
        {
          where: { cognito_uid: userID },
        }
      );
      const userData = await this.user.findOne({
        where: {
          cognito_uid: userID,
        },
        attributes: [
          'config',
          'login_count',
          'auth_redirect_url',
          'profile_picture',
        ],
        raw: true,
      });
      return userData;
    } catch (error) {
      this.logger.error('Error occurred in getUserDetails::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    let encryptedPassword;
    let signInResponse;
    let userID;
    let isUserMigrated;
    const { body, headers } = this.request;
    const { authtoken } = headers;
    const response = await verifyCsrfToken(authtoken);
    const requestData = mapResetPasswordForMigratedUser(body);
    const { newPassword, email } = requestData;
    const checkUser = await this.findUser(email);
    /* eslint-disable camelcase */
    if (checkUser && checkUser != null) {
      const { is_migrated, cognito_uid } = checkUser;
      userID = cognito_uid;
      isUserMigrated = is_migrated;
    } else {
      throw new HttpError(400, this.request.t('USER_NOT_FOUND'));
    }

    const requestMapData = mapSignInDataForMigratedUser(body);
    try {
      if (
        response.ResponseCode &&
        response.ResponseMessage == 'User authorized'
      ) {
        this.validate(requestData, isUserMigrated);
        encryptedPassword = await hashPassword(newPassword);
        const result = await this.cognitoResetPassword(requestData);
        if (result) {
          const mappedData = mapUserPasswordData(encryptedPassword);
          const userData = await this.updateUserPassword(mappedData, userID);
          this.logger.info(`Migrated User Data :: ${JSON.stringify(userData)}`);
          signInResponse = await this.cognitoSignIn(requestMapData);
          const userDetailObj = await this.getUserDetails(signInResponse.uid);
          if (userDetailObj) {
            signInResponse.config = userDetailObj.config;
            signInResponse.loginCount = userDetailObj.login_count;
            signInResponse.authRedirectURL = userDetailObj.auth_redirect_url;
            signInResponse.profilePicture = userDetailObj.profile_picture;
          }
        }
        return { data: signInResponse, msgCode: 'PASSWORD_CHANGE' };
      }
      return {
        data: {},
        msgCode: response.ResponseMessage,
      };
    } catch (error) {
      this.logger.error('Error occurred in MigratedUserChangePassword ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new MigratedUserChangePassword(
      request,
      response,
      Cognito,
      User
    );
    return useCase;
  }
};
