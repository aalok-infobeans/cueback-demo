const HttpError = require('standard-http-error');
const BaseUseCase = require('../../../BaseUseCase');
const Cognito = require('../../../../services/cognito/CognitoAuthControls');
const { User } = require('../../../../models');
const Role = require('../../../../common/enumerations/Role');
const {
  mapResetPasswordData,
  mapUserPasswordData,
} = require('../../../../core/usersUtils');
const { hashPassword } = require('../../../../core/BcryptHashControl');
const { deleteCachedData } = require('../../../../core/redisUtils');
const { envData } = require('../../../../config/config');

const { CACHE_PREFIX } = envData;
const redisKey = `${CACHE_PREFIX}-Users`;

module.exports = class ChangePasswordUseCase extends BaseUseCase {
  constructor(request, response, cognito, user) {
    super(request, response);
    this.cognito = cognito;
    this.user = user;
    this.logger = this.logger.getContext('', {
      file: 'ChangePasswordUseCase.js',
    });
  }

  validate(requestData) {
    const { newPassword, password } = requestData;

    // eslint-disable-next-line security/detect-possible-timing-attacks
    if (password === newPassword) {
      throw new HttpError(400, this.request.t('SAME_PASSWORD'));
    }
  }

  async execute() {
    const loggedInUser = this.request.user;
    const userID = loggedInUser.sub;
    const userEmail = loggedInUser.email;
    await this.authorize(
      [Role.Alumni, Role.Superadmin, Role.Supervisor],
      loggedInUser
    );
    let encryptedPassword;
    const { body } = this.request;
    const requestData = mapResetPasswordData(body, userEmail);
    const { newPassword } = requestData;
    this.validate(requestData);
    try {
      encryptedPassword = await hashPassword(newPassword);
      const result = await this.cognitoResetPassword(requestData);
      if (result) {
        const mappedData = mapUserPasswordData(encryptedPassword);
        const userData = await this.updateUserPassword(mappedData, userID);
        await deleteCachedData(`${redisKey}-${userID}`);
        this.logger.info(`User Data :: ${JSON.stringify(userData)}`);
      }
      return { data: result, msgCode: 'PASSWORD_CHANGE' };
    } catch (error) {
      this.logger.error('Error occurred in ChangePasswordUseCase ::');
      this.logger.error(error.stack);
      throw error;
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

  static create(request, response) {
    const useCase = new ChangePasswordUseCase(request, response, Cognito, User);
    return useCase;
  }
};
