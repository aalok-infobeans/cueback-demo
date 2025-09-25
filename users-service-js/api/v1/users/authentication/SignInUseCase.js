const BaseUseCase = require('../../../BaseUseCase');
const Cognito = require('../../../../services/cognito/CognitoAuthControls');
const { User } = require('../../../../models');
const {
  mapSignInData,
  updateIsMigratedValue,
} = require('../../../../core/usersUtils');
const IdentityProvider = require('../../../../common/enumerations/IdentityProvider');

module.exports = class SignInUseCase extends BaseUseCase {
  constructor(request, response, cognito, user) {
    super(request, response);
    this.cognito = cognito;
    this.user = user;
    this.logger = this.logger.getContext('', {
      file: 'SignInUseCase.js',
    });
  }

  async checkUserExist(email) {
    try {
      const confirmedUserDetails = await this.user.findOne({
        where: { primary_email: email, is_migrated: true },
        raw: true,
      });
      return confirmedUserDetails;
    } catch (error) {
      this.logger.error('Error occurred in checkUserExist ::');
      this.logger.error(error);
      throw error;
    }
  }

  async updateUserData(mappedData, email) {
    try {
      const result = await this.user.update(mappedData, {
        where: {
          primary_email: email,
          is_migrated: true,
        },
      });
      return result;
    } catch (error) {
      this.logger.error('Error occurred in updateUserData ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    const { body } = this.request;
    const mappedSignData = mapSignInData(body);
    const { email } = mappedSignData;
    try {
      // MIGRATION
      const userRecord = await this.checkUserExist(email);
      if (userRecord && userRecord != null) {
        const isMigratedValueInDb = userRecord.is_migrated;
        const providerNameValueInDb = userRecord.provider_name;
        const cognitoUidValueInDb = userRecord.cognito_uid;
        if (
          isMigratedValueInDb == 1 &&
          providerNameValueInDb == IdentityProvider.Cognito &&
          cognitoUidValueInDb
        ) {
          const mappedData = updateIsMigratedValue();
          await this.updateUserData(mappedData, email);
        }
        if (
          isMigratedValueInDb == 1 &&
          providerNameValueInDb == IdentityProvider.Apple &&
          cognitoUidValueInDb
        ) {
          const mappedData = updateIsMigratedValue();
          await this.updateUserData(mappedData, email);
        }
        if (
          isMigratedValueInDb == 1 &&
          providerNameValueInDb == IdentityProvider.Google &&
          cognitoUidValueInDb
        ) {
          const mappedData = updateIsMigratedValue();
          await this.updateUserData(mappedData, email);
        }
      }

      const response = await this.cognitoSignIn(mappedSignData);
      const userData = await this.getUserDetails(response.uid);
      if (userData) {
        response.config = userData.config;
        response.loginCount = userData.login_count;
        response.authRedirectURL = userData.auth_redirect_url;
        response.profilePicture = userData.profile_picture;
      }
      return { data: response, msgCode: 'USER_SIGNED_IN' };
    } catch (error) {
      this.logger.error('Error occurred in SignInUseCase ::');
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

  static create(request, response) {
    const useCase = new SignInUseCase(request, response, Cognito, User);
    return useCase;
  }
};
