/* eslint-disable camelcase */
const BaseUseCase = require('../../BaseUseCase');
const { User } = require('../../../models');
const Role = require('../../../common/enumerations/Role');
const { mapResponseData } = require('../../../core/usersUtils');
const {
  setDataIntoCache,
  deleteCachedData,
} = require('../../../core/redisUtils');
const { envData } = require('../../../config/config');

const { CACHE_PREFIX } = envData;
const redisKey = `${CACHE_PREFIX}-Users`;

module.exports = class UpdateLoginCountUseCase extends BaseUseCase {
  constructor(request, response, user) {
    super(request, response);
    this.user = user;
    this.logger = this.logger.getContext('', {
      file: 'UpdateLoginCountUseCase.js',
    });
  }

  async updateLoginCount(userID) {
    try {
      await this.user.increment(
        { login_count: 1 },
        {
          where: { cognito_uid: userID },
        }
      );
    } catch (error) {
      this.logger.error('Error occurred in updateLoginCount ::');
      this.logger.error(error.stack);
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

  async execute() {
    const loggedInUser = this.request.user;
    await this.authorize(
      [Role.Alumni, Role.Superadmin, Role.Supervisor],
      loggedInUser
    );
    const userID = loggedInUser.sub;

    try {
      await this.updateLoginCount(userID);
      await deleteCachedData(`${redisKey}-${userID}`);
      await this.getUserAndCacheIt(userID);

      return {
        data: {},
        msgCode: 'DATA_UPDATED',
      };
    } catch (error) {
      this.logger.error('Error occurred in UpdateLoginCount ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new UpdateLoginCountUseCase(request, response, User);
    return useCase;
  }
};
