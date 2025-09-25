const moment = require('moment');
const BaseUseCase = require('../../../BaseUseCase');
const Cognito = require('../../../../services/cognito/CognitoAuthControls');
const { User } = require('../../../../models');
const { hashPassword } = require('../../../../core/BcryptHashControl');
const {
  mapSignUpRequestData,
  mapUserSignUpData,
  mapExistingUserData,
} = require('../../../../core/usersUtils');
const {
  newUserSignupReferralCode,
} = require('../../../../core/generateReferralCodeUtils');
const EmailService = require('../../../../services/email/SendgridEmailByDynamicTemplate');
const IdentityProvider = require('../../../../common/enumerations/IdentityProvider');
const AppType = require('../../../../common/enumerations/AppType');
const Platform = require('../../../../common/enumerations/PlatformType');
const {
  callMemoryService,
  callMediaService,
} = require('../../../../core/serviceCallUtils');
const {
  updateCognitoUIDInUserDb,
} = require('../../../../scripts/UpdateCognitoUuids');
const { envData } = require('../../../../config/config');
const Notification = require('../../../../common/enumerations/Notification');

const { INTERNAL_CALL_USERNAME, INTERNAL_CALL_PASSWORD, WEBAPP_BASE_URL } =
  envData;
module.exports = class SignUpUseCase extends BaseUseCase {
  constructor(request, response, cognito, user, emailService) {
    super(request, response);
    this.cognito = cognito;
    this.user = user;
    this.emailService = emailService;
    this.logger = this.logger.getContext('', {
      file: 'SignUpUseCase.js',
    });
  }

  async cognitoSignUp(mappedData) {
    try {
      const response = await this.cognito.signUp(mappedData);
      return response;
    } catch (error) {
      this.logger.error('Error occurred in cognitoSignUp::');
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

  async createNewUser(mappedData) {
    try {
      const response = await this.user.create(mappedData);
      this.logger.info(`Cognito user data :: ${JSON.stringify(response)}`);
      return response;
    } catch (error) {
      this.logger.error('Error occurred in createNewUser::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async cognitoAddUserIntoGroup(userName) {
    try {
      const response = await this.cognito.addUserIntoGroup(userName);
      return response;
    } catch (error) {
      this.logger.error('Error occurred in cognitoAddUserIntoGroup::');
      this.logger.error(error.stack);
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
    let encryptedPassword;
    const { body } = this.request;
    const requestData = mapSignUpRequestData(body);
    const { email, firstName, lastName, authRedirectURL, inviteToken } =
      requestData;
    const { password } = requestData;
    let inviteeUserID = null;
    let inviteeReferralCode = null;
    if (inviteToken) {
      const decryptedData = atob(inviteToken);
      const result = decryptedData.split(':');
      [inviteeUserID, inviteeReferralCode] = result;
    }

    const { platform, origin } = this.request.headers;
    let originHost = origin;
    // fall back to the base url in case the incoming request is from mobile
    if (platform == Platform.Andriod || platform == Platform.iOS) {
      originHost = WEBAPP_BASE_URL;
    }
    try {
      encryptedPassword = await hashPassword(password);
      const userRecord = await this.checkUserExist(email);
      const cognitoUser = await this.cognitoSignUp(requestData);
      const userName = cognitoUser.user.username;
      await this.cognitoAddUserIntoGroup(userName);
      const userDetails = {
        username: cognitoUser.user.username,
        uid: cognitoUser.userSub,
      };

      // MIGRATION: Here we are updating new UUID for the user
      if (userRecord && userRecord != null && userRecord.is_migrated == 1) {
        const providerNameValueInDb = userRecord.provider_name;
        const cognitoUidValueInDb = userRecord.cognito_uid;
        const reqData = {
          newCognitoUid: userDetails.uid,
          temporaryCognitoUid: cognitoUidValueInDb,
        };
        if (
          (cognitoUidValueInDb !== userDetails.uid &&
            providerNameValueInDb == IdentityProvider.Google) ||
          IdentityProvider.Apple
        ) {
          await updateCognitoUIDInUserDb(reqData);
          const updateCognitoUIdInMemoryService =
            '/v1/memories/update-cognitoid';
          const memoryServiceRes = await callMemoryService({
            endPoint: `${updateCognitoUIdInMemoryService}`,
            headers: {
              username: INTERNAL_CALL_USERNAME,
              password: INTERNAL_CALL_PASSWORD,
              apptype: AppType.MicroService,
              platform: Platform.Other,
            },
            requestBody: reqData,
            methodName: 'PUT',
          });
          this.logger.info(
            `Memory service response :: ${JSON.stringify(memoryServiceRes)}`
          );
          const updateCognitoUIdInMediaService = '/v1/media/update-cognitoid';
          const mediaServiceRes = await callMediaService({
            endPoint: `${updateCognitoUIdInMediaService}`,
            headers: {
              username: INTERNAL_CALL_USERNAME,
              password: INTERNAL_CALL_PASSWORD,
              apptype: AppType.MicroService,
              platform: Platform.Other,
            },
            requestBody: reqData,
            methodName: 'PUT',
          });
          this.logger.info(
            `Media service response :: ${JSON.stringify(mediaServiceRes)}`
          );
          const responseObj = {
            username: email,
            uid: userDetails.uid,
          };
          if (memoryServiceRes.code === 200 && mediaServiceRes.code === 200) {
            const mappedData = mapExistingUserData(userDetails.uid);
            await this.updateUserData(mappedData, email);
            return { data: responseObj, msgCode: 'COGNITO_ID_UPDATED' };
          }
          return { data: {}, msgCode: 'FAILED_TO_UPDATE_COGNITO_ID' };
        }
      }

      const users = await this.getAllUsers(firstName, lastName);
      const referralCode = newUserSignupReferralCode(
        users,
        firstName,
        lastName
      );
      const cognitoUserDetails = await this.cognitoGetUserDetails(email);
      const mappedData = mapUserSignUpData(
        cognitoUserDetails,
        encryptedPassword,
        authRedirectURL,
        referralCode,
        inviteeUserID,
        inviteeReferralCode
      );
      const userData = await this.createNewUser(mappedData);
      const linkExpirationTime = moment(Date.now()).add({ days: 1 }).unix();
      const encryptedToken = btoa(
        `${cognitoUser.userSub}:${linkExpirationTime}`
      );

      const emailTemplateInfo = {
        templateID: Notification.AccountActivationEmailByPostMark,
        data: {
          action_url: `${originHost}/auth/verify-account/${encryptedToken}`,
          verification_url: `${originHost}/auth/verify-account/${encryptedToken}`,
        },
      };
      if (userData) {
        await this.emailService.sendDynamicEmailByPostmark(
          firstName,
          email,
          emailTemplateInfo
        );
      }

      return { data: userDetails, msgCode: 'REGISTER_ACCOUNT' };
    } catch (error) {
      this.logger.error('Error occurred in SignUpUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new SignUpUseCase(
      request,
      response,
      Cognito,
      User,
      new EmailService()
    );
    return useCase;
  }
};
