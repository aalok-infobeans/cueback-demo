/* eslint-disable camelcase */
const BaseUseCase = require('../../BaseUseCase');
const Role = require('../../../common/enumerations/Role');
const { saveBackgroundImage, deleteFile } = require('../../../services/S3/s3');
const {
  mapBackgroungImageData,
  mapResponseData,
} = require('../../../core/usersUtils');
const { User } = require('../../../models');
const {
  setDataIntoCache,
  deleteCachedData,
  getMemoryCacheKeysAndDelete,
} = require('../../../core/redisUtils');
const { envData } = require('../../../config/config');

const { CACHE_PREFIX } = envData;
const redisKey = `${CACHE_PREFIX}-Users`;
const memoryRedisKey = `${CACHE_PREFIX}-Memories`;

module.exports = class SaveBackgroundImageUseCase extends BaseUseCase {
  constructor(request, response, user) {
    super(request, response);
    this.user = user;
    this.logger = this.logger.getContext('', {
      file: 'SaveBackgroundImageUseCase.js',
    });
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
      this.logger.error(error);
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
      this.logger.error(error);
      throw error;
    }
  }

  async saveBackgroundImageOnS3(request, userID) {
    try {
      const { file } = request;
      const fileName = `${userID}-${Date.now()}`;
      const s3Path = await saveBackgroundImage(file, fileName);
      await deleteFile(file.path); // Delete file from uploads/raw
      if (s3Path) {
        const mappedData = mapBackgroungImageData(s3Path);
        await this.saveBackgroundImageInDatabase(mappedData, userID);
        return s3Path;
      }
      return;
    } catch (error) {
      this.logger.error('Error occurred in saveBackgroundImageOnS3 ::');
      this.logger.error(error);
      // Delete file from uploads/raw
      if (request.file) {
        await deleteFile(request.file.path);
      }
      throw error;
    }
  }

  async saveBackgroundImageInDatabase(mappedData, userID) {
    try {
      const result = await this.user.update(mappedData, {
        where: {
          cognito_uid: userID,
        },
      });

      return result;
    } catch (error) {
      this.logger.error('Error occurred in saveBackgroundImageInDatabase ::');
      this.logger.error(error);
      throw error;
    }
  }

  async execute() {
    const loggedInUser = this.request.user;
    const userID = loggedInUser.sub;
    await this.authorize(
      [Role.Alumni, Role.Superadmin, Role.Supervisor],
      loggedInUser
    );
    try {
      let msgCode = 'API_ERROR';
      const result = await this.saveBackgroundImageOnS3(this.request, userID);
      if (result) {
        msgCode = 'IMAGE_UPLOADED_AND_SAVED';
        await deleteCachedData(`${redisKey}-${userID}`);
        await this.getUserAndCacheIt(userID);
        //  Deleting the memory cache asynchronously.
        getMemoryCacheKeysAndDelete(`${memoryRedisKey}-${userID}`);
      }
      return { data: {}, msgCode };
    } catch (error) {
      this.logger.error('Error occurred in SaveBackgroundImageUseCase ::');
      this.logger.error(error);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new SaveBackgroundImageUseCase(request, response, User);
    return useCase;
  }
};
