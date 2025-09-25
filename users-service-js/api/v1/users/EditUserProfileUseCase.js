const HttpError = require('standard-http-error');
const BaseUseCase = require('../../BaseUseCase');
const Role = require('../../../common/enumerations/Role');
const ProfilePicturePath = require('../../../common/enumerations/ProfilePicturePath');
const { User } = require('../../../models');
const Cognito = require('../../../services/cognito/CognitoAuthControls');
const {
  mapUpdateUserProfileData,
  mapResponseData,
} = require('../../../core/usersUtils');
const {
  newUserSignupReferralCode,
} = require('../../../core/generateReferralCodeUtils');
const { updateUserProfilePicture } = require('../../../query/rawQuery');
const { uploadProfilePic, deleteFile } = require('../../../services/S3/s3');

const {
  setDataIntoCache,
  deleteCachedData,
  getMemoryCacheKeysAndDelete,
} = require('../../../core/redisUtils');
const { envData } = require('../../../config/config');

const { CACHE_PREFIX } = envData;
const redisKey = `${CACHE_PREFIX}-Users`;
const memoryRedisKey = `${CACHE_PREFIX}-Memories`;

module.exports = class EditUserProfileUseCase extends BaseUseCase {
  constructor(request, response, user, cognito) {
    super(request, response);
    this.user = user;
    this.cognito = cognito;
    this.logger = this.logger.getContext('', {
      file: 'EditUserProfileUseCase.js',
    });
  }

  validate(body) {
    const { firstName, lastName } = body;
    if (!firstName || !lastName) {
      throw new HttpError(400, this.request.t('FIRST_AND_LASTNAME_NOT_EMPTY'));
    }
  }

  async updateUserProfilePictureData(request, requestBody, userID) {
    try {
      const { profilePictureProviderName } = requestBody;
      const dbParams = {
        profilePicture: { providerName: profilePictureProviderName },
        userID,
      };
      if (profilePictureProviderName == 'upload') {
        const { file } = request;

        // Adding in the currentTimestamp to the userID to create unique name for
        // every uploaded userID.
        // This unique URI will help in Front End Caching of images.
        const fileName = `${userID}-${Date.now()}`;
        const s3Path = await uploadProfilePic(file, fileName);
        await deleteFile(file.path); // Delete file from uploads/raw
        dbParams.profilePicture.path = s3Path;
      } else {
        dbParams.profilePicture.path = requestBody.profilePicturePath;
      }
      const updateDataResult = await updateUserProfilePicture(dbParams);
      return updateDataResult;
    } catch (error) {
      this.logger.error('Error occurred in updateUserProfilePictureData ::');
      this.logger.error(error.stack);
      // Delete file from uploads/raw
      if (request.file) {
        await deleteFile(request.file.path);
      }
      throw error;
    }
  }

  async getUserAndCacheIt(userID) {
    try {
      const usersData = await this.findUser(userID);
      const data = mapResponseData([usersData]);
      await setDataIntoCache(`${redisKey}-${userID}`, {
        data,
      });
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

  async execute() {
    let referralCode;
    const { body } = this.request;
    const requestEmail = body.email;
    const {
      profilePictureProviderName,
      identityProviderName,
      firstName,
      lastName,
    } = body;
    const loggedInUser = this.request.user;
    const userID = loggedInUser.sub;
    await this.authorize(
      [Role.Alumni, Role.Superadmin, Role.Supervisor],
      loggedInUser
    );
    this.validate(body);
    if (identityProviderName === ProfilePicturePath.Apple) {
      const users = await this.getAllUsers(firstName, lastName);
      referralCode = newUserSignupReferralCode(users, firstName, lastName);
    }
    try {
      const mappedData = mapUpdateUserProfileData(body);
      if (referralCode) {
        mappedData.referral_code = referralCode;
      }
      await this.validateUserEmail(userID, requestEmail);
      if (profilePictureProviderName) {
        await this.updateUserProfilePictureData(this.request, body, userID);
        await deleteCachedData(`${redisKey}-${userID}`);
        await this.getUserAndCacheIt(userID);
        //  Deleting the memory cache asynchronously.
        getMemoryCacheKeysAndDelete(`${memoryRedisKey}-${userID}`);
      }
      const response = await this.cognitoUserDetailsUpdate(body, loggedInUser);
      if (response) {
        await this.updateUserProfile(mappedData, userID);
        await deleteCachedData(`${redisKey}-${userID}`);
        await this.getUserAndCacheIt(userID);
        //  Deleting the memory cache asynchronously.
        getMemoryCacheKeysAndDelete(`${memoryRedisKey}-${userID}`);
        return { data: {}, msgCode: 'PROFILE_UPDATED' };
      }
      return { data: {}, msgCode: 'API_ERROR' };
    } catch (error) {
      this.logger.error('Error occurred in updateUserProfile ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async cognitoUserDetailsUpdate(body, loggedInUser) {
    try {
      const response = await this.cognito.adminUpdateUserProfile(
        body,
        loggedInUser
      );
      return response;
    } catch (error) {
      this.logger.error('Error occurred in cognitoUserDetailsUpdate ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async updateUserProfile(mappedData, userID) {
    try {
      const result = await this.user.update(mappedData, {
        where: {
          cognito_uid: userID,
        },
      });
      return result;
    } catch (error) {
      this.logger.error('Error occurred in updateUserProfile ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async validateUserEmail(userID, requestEmail) {
    try {
      const response = await this.user.findOne({
        where: {
          cognito_uid: userID,
        },
        attributes: ['primary_email'],
        raw: true,
      });
      if (!response) {
        throw new HttpError(400, this.request.t('EMAIL_ID_NOT_REGISTERED'));
      }
      if (response.primary_email !== requestEmail) {
        throw new HttpError(400, this.request.t('EMAIL_ID_ARE_NOT_SAME'));
      }
    } catch (error) {
      this.logger.error('Error occurred in validateUserEmail ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new EditUserProfileUseCase(
      request,
      response,
      User,
      Cognito
    );
    return useCase;
  }
};
