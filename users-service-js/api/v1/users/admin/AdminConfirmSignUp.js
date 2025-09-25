/* eslint-disable camelcase */
const moment = require('moment');
const HttpError = require('standard-http-error');
const BaseUseCase = require('../../../BaseUseCase');
const Cognito = require('../../../../services/cognito/CognitoAuthControls');
const {
  newUserSubscription,
} = require('../../../../services/sendgrid/subscribeNewUser');

const { User } = require('../../../../models');
const UserStatusType = require('../../../../common/enumerations/UserStatusType');
const {
  mapConfirmSignupData,
  mapResponseData,
  createDataForSubscription,
} = require('../../../../core/usersUtils');
const { setDataIntoCache } = require('../../../../core/redisUtils');
const {
  sendFirstEmailInWelcomeSeries,
} = require('../../../../core/usersUtils');

const { envData } = require('../../../../config/config');

const { CACHE_PREFIX } = envData;
const redisKey = `${CACHE_PREFIX}-Users`;

module.exports = class AdminConfirmSignUp extends BaseUseCase {
  constructor(request, response, cognito, user) {
    super(request, response);
    this.cognito = cognito;
    this.user = user;
    this.logger = this.logger.getContext('', {
      file: 'AdminConfirmSignUp.js',
    });
  }

  async getUserAndCacheIt(userID) {
    try {
      const usersData = await this.findNewConfirmedUser(userID);
      const data = mapResponseData([usersData]);
      await setDataIntoCache(`${redisKey}-${userID}`, {
        data,
      });
      return data;
    } catch (error) {
      this.logger.error('Error occurred in getUserAndCacheIt  ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async findNewConfirmedUser(userID) {
    try {
      const confirmedUserDetails = await this.user.findOne({
        where: { cognito_uid: userID },
        raw: true,
      });
      return confirmedUserDetails;
    } catch (error) {
      this.logger.error('Error occurred in findNewConfirmedUser ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async getUserConfigData(userID) {
    try {
      const configData = await this.user.findOne({
        where: { cognito_uid: userID },
        raw: true,
        attributes: ['config'],
      });
      return configData;
    } catch (error) {
      this.logger.error('Error occurred in getUserConfigData ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async isVerifiedUser(username) {
    try {
      const userData = await this.user.findOne({
        where: { cognito_uid: username },
        raw: true,
        attributes: ['cognito_uid', 'status', 'primary_email'],
      });

      if (userData.status == UserStatusType.Active) {
        return true;
      }
      return false;
    } catch (error) {
      this.logger.error(`Error occurred in isVerifiedUser ${error.message}::`);
      this.logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    const { token } = this.request.body;
    const decryptedData = atob(token);
    const result = decryptedData.split(':');
    const [username, linkExpirationTime] = result;
    this.validate(linkExpirationTime);
    const currentTime = moment(Date.now()).unix();
    await this.activationLinkValidation(currentTime, linkExpirationTime);
    let responseData;
    try {
      // check is user is already verified
      if (await this.isVerifiedUser(username)) {
        return { data: {}, msgCode: 'ALREADY_CONFIRMED_USER' };
      }
      let response = await this.verifyEmail(username);
      await this.apiErrorValidation(response);
      const cognitoUser = await this.cognitoGetUserDetails(username);
      const mappedData = mapConfirmSignupData(cognitoUser);
      const userID = mappedData.cognito_uid;
      if (userID) {
        const redirectUrl = await this.fetchRedirectUrl(userID);
        response = { ...redirectUrl };

        // send welcome email to user after successful signup
        // but check if we have already sent the mail or not
        // user might click on the link in mail multiple times.
        const configDataFromDb = await this.getUserConfigData(userID);
        const configData = configDataFromDb.config;
        if (!configData.welcomeSeries || !configData.welcomSeries.first) {
          await sendFirstEmailInWelcomeSeries(response);
          // update the config with welcome series

          configData.welcomeSeries = {
            first: true,
            second: false,
            third: false,
          };
          mappedData.config = configData;
        }
        // update the verified timestamp after successful email verification
        mappedData.verified_at = new Date();

        const userData = await this.updateUserStatus(mappedData, userID);
        const cachedData = await this.getUserAndCacheIt(userID);
        responseData = createDataForSubscription(cachedData);
        this.logger.info(`Cognito user data :: ${JSON.stringify(userData)}`);
      }

      return { data: response, msgCode: 'CONFIRM_ACCOUNT' };
    } catch (error) {
      this.logger.error('Error occurred in AdminConfirmSignUp ::');
      this.logger.error(error.stack);
      throw error;
    } finally {
      if (responseData) newUserSubscription(responseData[0]);
    }
  }

  async activationLinkValidation(currentTime, linkExpirationTime) {
    if (currentTime > +linkExpirationTime) {
      throw new HttpError(400, this.request.t('ACTIVATION_LINK_EXPIRED'));
    }
  }

  async apiErrorValidation(response) {
    if (!response) {
      throw new HttpError(400, this.request.t('API_ERROR'));
    }
  }

  async adminConfirmUserSignUp(username) {
    try {
      await this.verifyEmail(username);
      const response = await this.cognito.confirmUserAccountByAdmin(username);
      return response;
    } catch (error) {
      this.logger.error('Error occurred in adminConfirmUserSignUp ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async cognitoGetUserDetails(username) {
    try {
      const response = await this.cognito.getUserDetails(username);
      return response;
    } catch (error) {
      this.logger.error('Error occurred in cognitoGetUserDetails ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async fetchRedirectUrl(userID) {
    try {
      const result = await this.user.findOne({
        where: { cognito_uid: userID },
        attributes: [
          ['cognito_uid', 'userID'],
          ['auth_redirect_url', 'authRedirectURL'],
          ['primary_email', 'email'],
        ],
        raw: true,
      });
      return result;
    } catch (error) {
      this.logger.error('Error occurred in fetchRedirectUrl ::');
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

  static create(request, response) {
    const useCase = new AdminConfirmSignUp(request, response, Cognito, User);
    return useCase;
  }
};
