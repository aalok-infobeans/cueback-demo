const BaseUseCase = require('../../../BaseUseCase');
const Cognito = require('../../../../services/cognito/CognitoAuthControls');
const { User } = require('../../../../models');
const { hashPassword } = require('../../../../core/BcryptHashControl');
const {
  mapSignUpRequestData,
  createDataForSubscription,
  mapResponseData,
  mapMigratedUserSignUpData,
  mapDataForUserAlreadyExistOnCognito,
} = require('../../../../core/usersUtils');
const {
  newUserSignupReferralCode,
} = require('../../../../core/generateReferralCodeUtils');
const {
  newUserSubscription,
} = require('../../../../services/sendgrid/subscribeNewUser');
const { setDataIntoCache } = require('../../../../core/redisUtils');
const { envData } = require('../../../../config/config');

const { CACHE_PREFIX } = envData;
const redisKey = `${CACHE_PREFIX}-Users`;

module.exports = class SignUpUserToCognito extends BaseUseCase {
  constructor(request, response, cognito, user) {
    super(request, response);
    this.cognito = cognito;
    this.user = user;
    this.logger = this.logger.getContext('', {
      file: 'SignUpUserToCognito.js',
    });
  }

  async adminConfirmUserSignUp(username) {
    try {
      await this.verifyEmail(username);
      const response = await this.cognito.confirmUserAccountByAdmin(username);
      return response;
    } catch (error) {
      this.logger.error('Error occurred in adminConfirmUserSignUp ::');
      this.logger.error(error);
      throw error;
    }
  }

  async cognitoGetUserDetails(username) {
    try {
      const response = await this.cognito.getUserDetails(username);
      return response;
    } catch (error) {
      this.logger.error('Error occurred in cognitoGetUserDetails ::');
      this.logger.error(error);
      throw error;
    }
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
      this.logger.error(error);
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
      this.logger.error(error);
      throw error;
    }
  }

  async checkUserExist(email) {
    try {
      const confirmedUserDetails = await this.user.findOne({
        where: { primary_email: email },
        raw: true,
      });
      return confirmedUserDetails;
    } catch (error) {
      this.logger.error('Error occurred in checkUserExist ::');
      this.logger.error(error);
      throw error;
    }
  }

  async verifyEmail(username) {
    const userData = { sub: username };
    try {
      await this.cognito.verifyEmail(userData);
    } catch (error) {
      this.logger.error('Error occurred in verifyEmail ::');
      this.logger.error(error);
      throw error;
    }
  }

  async cognitoSignUp(mappedData) {
    try {
      const response = await this.cognito.signUp(mappedData);
      return response;
    } catch (error) {
      this.logger.error('Error occurred in cognitoSignUp::');
      this.logger.error(error);
      throw error;
    }
  }

  async createNewUser(mappedData) {
    try {
      const response = await this.user.create(mappedData, {
        raw: true,
      });
      this.logger.info(`Cognito user data :: ${JSON.stringify(response)}`);
      return response;
    } catch (error) {
      this.logger.error('Error occurred in createNewUser::');
      this.logger.error(error);
      throw error;
    }
  }

  async cognitoAddUserIntoGroup(userName) {
    try {
      const response = await this.cognito.addUserIntoGroup(userName);
      return response;
    } catch (error) {
      this.logger.error('Error occurred in cognitoAddUserIntoGroup::');
      this.logger.error(error);
      throw error;
    }
  }

  async getAllUsers(firstName, lastName) {
    try {
      const users = await this.user.findAll({
        where: { first_name: firstName, last_name: lastName },
        attributes: ['id', 'cognito_uid', 'first_name', 'last_name'],
        raw: true,
      });
      return users;
    } catch (error) {
      this.logger.error('Error occurred in getAllUsers during DB call ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async deleteExistingUserFromDb(userID) {
    try {
      const result = await this.user.destroy({
        where: {
          cognito_uid: userID,
        },
      });
      return result;
    } catch (error) {
      this.logger.error('Error occurred in deleteExistingUserFromDb ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async deleteExistingUserRecord(cognitoUid) {
    try {
      const userDeletedFromCognito = await this.cognito.deleteUserFromCognito(
        cognitoUid
      );
      this.logger.info(
        `User deleted from cognito :: ${JSON.stringify(userDeletedFromCognito)}`
      );
      const userDeletedFromDb = await this.deleteExistingUserFromDb(cognitoUid);
      this.logger.info(
        `Cognito user deleted from db :: ${JSON.stringify(userDeletedFromDb)}`
      );
    } catch (error) {
      this.logger.error('Error occurred in deleteExistingUserRecord ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    let encryptedPassword;
    const { body } = this.request;
    const requestData = mapSignUpRequestData(body);
    const { email, firstName, lastName, password, isVerified } = requestData;
    let responseData;
    let userID;
    try {
      const userDetails = await this.checkUserExist(email);
      if (userDetails && userDetails != null) {
        const mappedDataRecord =
          mapDataForUserAlreadyExistOnCognito(userDetails);
        return {
          data: mappedDataRecord,
          msgCode: 'ACCOUNT_WITH_EMAIL_ALREADY_EXIST',
        };
      }

      encryptedPassword = await hashPassword(password);
      const cognitoUser = await this.cognitoSignUp(requestData);
      const userName = cognitoUser.user.username;
      userID = cognitoUser.userSub;
      await this.cognitoAddUserIntoGroup(userName);
      const cognitoUserDetails = await this.cognitoGetUserDetails(email);
      const users = await this.getAllUsers(firstName, lastName);
      const referralCode = newUserSignupReferralCode(
        users,
        firstName,
        lastName
      );
      let status = false;
      if (userID) {
        if (isVerified == true) {
          status = true;
          await this.adminConfirmUserSignUp(userID);
        }
        const mappedData = mapMigratedUserSignUpData(
          cognitoUserDetails,
          encryptedPassword,
          referralCode,
          status
        );
        const userData = await this.createNewUser(mappedData);
        const cachedData = await this.getUserAndCacheIt(userID);
        responseData = createDataForSubscription(cachedData);
        this.logger.info(`Cognito user data :: ${JSON.stringify(userData)}`);
      }
      return { data: responseData, msgCode: 'USER_CREATED_AND_ACTIVATED' };
    } catch (error) {
      this.logger.error('Error occurred in SignUpUserToCognito ::');
      this.logger.error(error.stack);
      throw error;
    } finally {
      if (responseData) newUserSubscription(responseData[0]);
    }
  }

  static create(request, response) {
    const useCase = new SignUpUserToCognito(request, response, Cognito, User);
    return useCase;
  }
};
