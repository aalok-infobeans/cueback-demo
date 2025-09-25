/* eslint-disable camelcase */
const BaseUseCase = require('../../../BaseUseCase');
const Cognito = require('../../../../services/cognito/CognitoAuthControls');
const { User } = require('../../../../models');
const {
  mapConfirmSignUpRequestData,
  mapConfirmSignupData,
} = require('../../../../core/usersUtils');

module.exports = class ConfirmSignUpUseCase extends BaseUseCase {
  constructor(request, response, cognito, user) {
    super(request, response);
    this.cognito = cognito;
    this.user = user;
    this.logger = this.logger.getContext('', {
      file: 'ConfirmSignUpUseCase.js',
    });
  }

  async execute() {
    const { body } = this.request;
    const requestData = mapConfirmSignUpRequestData(body);
    const { email } = requestData;
    try {
      const response = await this.cognitoConfirmSignUpByCode(requestData);
      const cognitoUser = await this.cognitoGetUserDetails(email);
      const mappedData = mapConfirmSignupData(cognitoUser);
      const userID = mappedData.cognito_uid;
      const userData = await this.updateUserStatus(mappedData, userID);
      this.logger.info(`Cognito user data :: ${JSON.stringify(userData)}`);
      return { data: response, msgCode: 'CONFIRM_ACCOUNT' };
    } catch (error) {
      this.logger.error('Error occurred in ConfirmSignUpUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async cognitoConfirmSignUpByCode(requestData) {
    try {
      const response = await this.cognito.confirmSignUpByCode(requestData);
      return response;
    } catch (error) {
      this.logger.error('Error occurred in cognitoConfirmSignUpByCode ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async cognitoGetUserDetails(email) {
    try {
      const response = await this.cognito.getUserDetails(email);
      return response;
    } catch (error) {
      this.logger.error('Error occurred in cognitoGetUserDetails ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async updateUserStatus(mappedData, userID) {
    try {
      const response = await this.user.update(mappedData, {
        where: { cognito_uid: userID },
      });
      return response;
    } catch (error) {
      this.logger.error('Error occurred in updateUserStatus::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new ConfirmSignUpUseCase(request, response, Cognito, User);
    return useCase;
  }
};
