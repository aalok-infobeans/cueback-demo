const moment = require('moment');
const HttpError = require('standard-http-error');
const BaseUseCase = require('../../../BaseUseCase');
const Cognito = require('../../../../services/cognito/CognitoAuthControls');
const { User } = require('../../../../models');
const { mapChangeEmailData } = require('../../../../core/usersUtils');
const { deleteCachedData } = require('../../../../core/redisUtils');
const { envData } = require('../../../../config/config');

const { CACHE_PREFIX } = envData;
const redisKey = `${CACHE_PREFIX}-Users`;

module.exports = class ConfirmChangePrimaryEmailUseCase extends BaseUseCase {
  constructor(request, response, cognito, user) {
    super(request, response);
    this.cognito = cognito;
    this.user = user;
    this.logger = this.logger.getContext('', {
      file: 'ConfirmChangePrimaryEmailUseCase.js',
    });
  }

  validate(userID, loggedInUserID) {
    if (userID != loggedInUserID) {
      throw new HttpError(400, this.request.t('UUID_NOT_EXIST'));
    }
  }

  async activationLinkValidation(currentTime, linkExpirationTime) {
    if (currentTime > +linkExpirationTime) {
      throw new HttpError(400, this.request.t('EMAIL_CHANGE_LINK_EXPIRED'));
    }
  }

  async apiErrorValidation(response) {
    if (!response) {
      throw new HttpError(400, this.request.t('API_ERROR'));
    }
  }

  async updateUserEmailInDb(mappedData, loggedInUserID) {
    try {
      const response = await this.user.update(mappedData, {
        where: { cognito_uid: loggedInUserID },
      });
      return response;
    } catch (error) {
      this.logger.error('Error occurred in updateUserEmail::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async changeUserEmail(newEmail, loggedInUser) {
    try {
      const response = await this.cognito.changePrimaryEmail(
        newEmail,
        loggedInUser
      );
      return response;
    } catch (error) {
      this.logger.error('Error occurred in changeUserEmail::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    const loggedInUser = this.request.user;
    const loggedInUserID = loggedInUser.sub;
    const { token } = this.request.body;
    const decryptedData = atob(token);
    const result = decryptedData.split(':');
    const [userID, newEmail, linkExpirationTime] = result;
    this.validate(userID, loggedInUserID);
    const currentTime = moment(Date.now()).unix();
    await this.activationLinkValidation(currentTime, linkExpirationTime);
    try {
      const response = await this.changeUserEmail(newEmail, loggedInUser);
      await this.apiErrorValidation(response);
      const mappedData = mapChangeEmailData(userID, newEmail);
      const userData = await this.updateUserEmailInDb(
        mappedData,
        loggedInUserID
      );
      await deleteCachedData(`${redisKey}-${loggedInUserID}`);
      this.logger.info(`Cognito user data :: ${JSON.stringify(userData)}`);
      return { data: {}, msgCode: 'EMAIL_CHANGE' };
    } catch (error) {
      this.logger.error(
        'Error occurred in ConfirmChangePrimaryEmailUseCase ::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new ConfirmChangePrimaryEmailUseCase(
      request,
      response,
      Cognito,
      User
    );
    return useCase;
  }
};
