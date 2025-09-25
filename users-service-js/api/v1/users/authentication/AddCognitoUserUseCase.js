/* eslint-disable camelcase */
const HttpError = require('standard-http-error');
const jwtDecode = require('jwt-decode');
const BaseUseCase = require('../../../BaseUseCase');
const Cognito = require('../../../../services/cognito/CognitoAuthControls');
const { User } = require('../../../../models');
const {
  mapAddCognitoUserData,
  mapResponseData,
  cognitoUserDataForSubscription,
  mapExistingAddCognitoUserData,
  updateIsMigrated,
  updateIsMigratedAndProviderName,
  mapExistingAddCognitoUserForAppleUser,
  sendFirstEmailInWelcomeSeries,
} = require('../../../../core/usersUtils');
const {
  newUserSignupReferralCode,
} = require('../../../../core/generateReferralCodeUtils');
const { updateUserProfilePicture } = require('../../../../query/rawQuery');
const {
  updateCognitoUIDInUserDb,
} = require('../../../../scripts/UpdateCognitoUuids');

const {
  setDataIntoCache,
  deleteCachedData,
} = require('../../../../core/redisUtils');
const {
  callMemoryService,
  callMediaService,
} = require('../../../../core/serviceCallUtils');
const AppType = require('../../../../common/enumerations/AppType');
const Platform = require('../../../../common/enumerations/PlatformType');
const { envData } = require('../../../../config/config');

const { CACHE_PREFIX, INTERNAL_CALL_USERNAME, INTERNAL_CALL_PASSWORD } =
  envData;
const redisKey = `${CACHE_PREFIX}-Users`;
const {
  newUserSubscription,
} = require('../../../../services/sendgrid/subscribeNewUser');
const ProviderType = require('../../../../common/enumerations/ProviderType');

module.exports = class AddCognitoUserUseCase extends BaseUseCase {
  constructor(request, response, cognito, user) {
    super(request, response);
    this.cognito = cognito;
    this.user = user;
    this.logger = this.logger.getContext('', {
      file: 'AddCognitoUserUseCase.js',
    });
  }

  validate(cognitoUid) {
    const loggedInUser = this.request.user;
    const userID = loggedInUser.sub;
    if (cognitoUid !== userID) {
      throw new HttpError(400, this.request.t('UUID_NOT_EXIST'));
    }
  }

  async updateUserProfilePictureData(profileData) {
    try {
      const updateDataResult = await updateUserProfilePicture(profileData);
      return updateDataResult;
    } catch (error) {
      this.logger.error('Error occurred in updateUserProfilePictureData ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async getUserAndCacheIt(userID) {
    const userData = [];
    try {
      const userResult = await this.findUser(userID);
      userData.push(userResult);
      const data = mapResponseData(userData);
      await setDataIntoCache(`${redisKey}-${userID}`, {
        data,
      });
      return userData;
    } catch (error) {
      this.logger.error('Error occurred in getUserAndCacheIt  ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async findUser(userID) {
    try {
      const userDetailObj = await this.user.findOne({
        where: { cognito_uid: userID },
        raw: true,
      });
      return userDetailObj;
    } catch (error) {
      this.logger.error('Error occurred in findUser ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async findOrCreateCognitoUser(mappedData, cognito_uid) {
    try {
      const data = {};
      const [userData, isNewEntry] = await this.user.findOrCreate({
        where: { cognito_uid },
        defaults: mappedData,
        raw: true,
      });
      let msgCode = 'ALREADY_IN_DB';

      if (isNewEntry) {
        msgCode = 'ADDED_TO_DB';
      }
      return { data, msgCode };
    } catch (error) {
      this.logger.error('Error occurred in findOrCreateCognitoUser::');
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
      const response = await this.user.findOne({
        where: { cognito_uid: userID },
        raw: true,
        attributes: [
          'cognito_uid',
          'primary_email',
          'login_count',
          'config',
          'auth_redirect_url',
          'first_name',
          'last_name',
          'profile_picture',
          'birth_year',
          'identity_provider_user_id',
        ],
      });
      return response;
    } catch (error) {
      this.logger.error('Error occurred in getUserDetails ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async verifyEmail(loggedInUser) {
    const userData = { identities: loggedInUser.identities };
    try {
      await this.cognito.verifyEmail(userData);
    } catch (error) {
      this.logger.error('Error occurred in verifyEmail ::');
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

  async checkUserExist(email, identityProviderUserID) {
    try {
      let userDetails;
      userDetails = await this.user.findOne({
        where: { primary_email: email, is_migrated: true },
        raw: true,
      });
      if (userDetails == null) {
        userDetails = await this.user.findOne({
          where: {
            identity_provider_user_id: identityProviderUserID,
            is_migrated: true,
          },
          raw: true,
        });
      }
      return userDetails;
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

  async updateUserDataForAppleUser(mappedData, userEmailInDb) {
    try {
      const result = await this.user.update(mappedData, {
        where: {
          primary_email: userEmailInDb,
          is_migrated: true,
        },
      });
      return result;
    } catch (error) {
      this.logger.error('Error occurred in updateUserDataForAppleUser::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    const { jwtToken, inviteToken } = this.request.body;
    let inviteeUserID = null;
    let inviteeReferralCode = null;
    if (inviteToken) {
      const decryptedData = atob(inviteToken);
      const result = decryptedData.split(':');
      [inviteeUserID, inviteeReferralCode] = result;
    }
    const decodedValues = jwtDecode(jwtToken);
    /* eslint-disable prefer-const */
    let { sub, given_name, family_name, email, picture, identities } =
      decodedValues;
    const birthYear = decodedValues['custom:birthyear'];
    let [{ providerName, userId }] = identities;

    if (providerName === 'Google') {
      providerName = ProviderType.Google;
      picture = '';
    }
    if (providerName === 'SignInWithApple') {
      providerName = ProviderType.Apple;
      picture = '';
    }
    const userDetails = await this.checkUserExist(email, userId);
    // MIGRATION: Here we are updating new UUID for the user
    if (userDetails && userDetails != null) {
      const isMigratedValueInDb = userDetails.is_migrated;
      const providerNameValueInDb = userDetails.provider_name;
      const cognitoUidValueInDb = userDetails.cognito_uid;
      const userConfig = userDetails.config;
      const userProfilePic = userDetails.profile_picture;
      const userEmailInDb = userDetails.primary_email;

      const reqData = {
        newCognitoUid: sub,
        temporaryCognitoUid: cognitoUidValueInDb,
      };
      // When provider is same and migration done with dummy cognito uid.
      // Updating cognito id in user, memory and media service.
      if (
        isMigratedValueInDb == 1 &&
        providerNameValueInDb == providerName &&
        cognitoUidValueInDb !== sub
      ) {
        await updateCognitoUIDInUserDb(reqData);
        const updateCognitoUIdInMemoryService = '/v1/memories/update-cognitoid';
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
          userID: sub,
          email,
          birthYear,
          FullName: `${given_name} ${family_name}`,
          config: userConfig,
          profilePicture: userProfilePic,
        };

        if (memoryServiceRes.code === 200 && mediaServiceRes.code === 200) {
          const body = {
            sub,
            providerName,
            userId,
          };
          // Here we are updating email id when user have diffrent email in case of apple
          if (userEmailInDb != email) {
            const appleUserRequestData = {
              sub,
              providerName,
              userId,
              email,
            };
            const mappedDataForAppleUser =
              mapExistingAddCognitoUserForAppleUser(appleUserRequestData);
            await this.updateUserDataForAppleUser(
              mappedDataForAppleUser,
              userEmailInDb
            );
          }
          const mappedData = mapExistingAddCognitoUserData(body);
          await this.updateUserData(mappedData, email);
          return { data: responseObj, msgCode: 'COGNITO_ID_UPDATED' };
        }
        return { data: {}, msgCode: 'FAILED_TO_UPDATE_COGNITO_ID' };
      }
      // When provider is diffrent and migration done with dummy cognito uid.
      // Updating provider name cognito id.
      if (
        isMigratedValueInDb == 1 &&
        providerNameValueInDb !== providerName &&
        cognitoUidValueInDb !== sub
      ) {
        await updateCognitoUIDInUserDb(reqData);
        const updateCognitoUIdInMemoryService = '/v1/memories/update-cognitoid';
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
          userID: sub,
          email,
          birthYear,
          FullName: `${given_name} ${family_name}`,
          config: userConfig,
          profilePicture: userProfilePic,
        };
        if (memoryServiceRes.code === 200 && mediaServiceRes.code === 200) {
          const body = {
            sub,
            providerName,
            userId,
          };
          const mappedData = mapExistingAddCognitoUserData(body);
          await this.updateUserData(mappedData, email);
          return { data: responseObj, msgCode: 'COGNITO_ID_UPDATED' };
        }
        return { data: {}, msgCode: 'FAILED_TO_UPDATE_COGNITO_ID' };
      }
      // Updating is migrated value in db.
      if (
        isMigratedValueInDb == 1 &&
        providerNameValueInDb == providerName &&
        cognitoUidValueInDb == sub
      ) {
        const responseObj = {
          userID: sub,
          email,
          birthYear,
          FullName: `${given_name} ${family_name}`,
          config: userConfig,
          profilePicture: userProfilePic,
        };

        const body = {
          sub,
        };
        const mappedData = updateIsMigrated(body);
        await this.updateUserData(mappedData, email);
        return { data: responseObj, msgCode: 'PROVIDER_NAME_UPDATED' };
      }
      // Updating is migrated value in db.
      if (
        isMigratedValueInDb == 1 &&
        providerNameValueInDb !== providerName &&
        cognitoUidValueInDb == sub
      ) {
        const responseObj = {
          userID: sub,
          email,
          birthYear,
          FullName: `${given_name} ${family_name}`,
          config: userConfig,
          profilePicture: userProfilePic,
        };

        const body = {
          sub,
          providerName,
        };
        const mappedData = updateIsMigratedAndProviderName(body);
        await this.updateUserData(mappedData, email);
        return { data: responseObj, msgCode: 'PROVIDER_NAME_UPDATED' };
      }
    }

    const profilePicture = { providerName, path: picture };
    const body = {
      cognitoUid: sub,
      status: 'EXTERNAL_PROVIDER',
      firstName: given_name || '',
      lastName: family_name || '',
      primaryEmail: email,
      providerName,
      inviteeUserID,
      inviteeReferralCode,
      userId,
    };

    if (birthYear) {
      body.birthYear = birthYear;
    }
    const loggedInUser = this.request.user;
    const userID = loggedInUser.sub;
    const mappedData = mapAddCognitoUserData(body);
    const { cognito_uid, first_name, last_name } = mappedData;
    const firstName = first_name;
    const lastName = last_name;
    this.validate(cognito_uid);
    let responseData;
    try {
      if (providerName === ProviderType.Google) {
        const users = await this.getAllUsers(firstName, lastName);
        const referralCode = newUserSignupReferralCode(
          users,
          firstName,
          lastName
        );
        if (referralCode) {
          mappedData.referral_code = referralCode;
        }
      }
      const result = await this.findOrCreateCognitoUser(
        mappedData,
        cognito_uid
      );
      if (profilePicture && profilePicture.path && providerName) {
        await deleteCachedData(`${redisKey}-${userID}`);
        await this.updateUserProfilePictureData({ profilePicture, userID });
        await this.getUserAndCacheIt(userID);
      }
      const userData = await this.getUserDetails(cognito_uid);
      const {
        primary_email,
        config,
        login_count,
        auth_redirect_url,
        profile_picture,
        birth_year,
        identity_provider_user_id,
      } = userData;

      await this.verifyEmail(loggedInUser);

      // send welcome email to user after successful signup
      // but check if we have already sent the mail or not
      // user might click on the link the mail multiple times
      if (!config.welcomeSeries || !config.welcomeSeries.first) {
        this.logger.info(
          `Sending first welcome series mail to ${primary_email}`
        );
        await sendFirstEmailInWelcomeSeries({ email: primary_email, userID });
        config.welcomeSeries = {
          first: true,
          second: false,
          third: false,
        };
        this.logger.info(`First welcome series mail sent to ${primary_email}`);
        this.logger.info(
          `Updating ${primary_email} config with welcome series flags`
        );
        const response = await this.user.update(
          {
            config,
            verified_at: new Date(),
          },
          {
            where: { primary_email },
            silent: true,
          }
        );
        this.logger.info(
          `Updated ${primary_email} config with welcome series flags and verified_At timestamp`
        );
      }

      result.data = {
        userID: cognito_uid,
        email: primary_email,
        config,
        loginCount: login_count,
        authRedirectURL: auth_redirect_url,
        fullName: `${first_name} ${last_name}`,
        profilePicture: profile_picture,
        birthYear: birth_year,
        identityProviderUserID: identity_provider_user_id || null,
      };

      await deleteCachedData(`${redisKey}-${userID}`);
      const cachedData = await this.getUserAndCacheIt(userID);
      responseData = cognitoUserDataForSubscription(cachedData);
      return { data: result.data, msgCode: result.msgCode };
    } catch (error) {
      this.logger.error('Error occurred in AddCognitoUserUseCase ::');
      this.logger.error(error.stack);
      throw error;
    } finally {
      if (responseData) newUserSubscription(responseData[0]);
    }
  }

  static create(request, response) {
    const useCase = new AddCognitoUserUseCase(request, response, Cognito, User);
    return useCase;
  }
};
