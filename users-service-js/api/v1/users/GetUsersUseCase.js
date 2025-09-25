const HttpError = require('standard-http-error');
const BaseUseCase = require('../../BaseUseCase');
const { User } = require('../../../models');
const Role = require('../../../common/enumerations/Role');
const UserStatusType = require('../../../common/enumerations/UserStatusType');
const AppType = require('../../../common/enumerations/AppType');
const {
  mapResponseData,
  filterResponseData,
} = require('../../../core/usersUtils');
const generalUtils = require('../../../core/generalUtils');
const { getCachedData, setDataIntoCache } = require('../../../core/redisUtils');
const { envData } = require('../../../config/config');

const { CACHE_PREFIX, PAGE_SIZE_LIMIT } = envData;
const redisKey = `${CACHE_PREFIX}-Users`;

module.exports = class GetUsersUseCase extends BaseUseCase {
  constructor(request, response, user) {
    super(request, response);
    this.user = user;
    this.logger = this.logger.getContext('', {
      file: 'GetUsersUseCase.js',
    });
  }

  validate() {
    const { status, pageSize } = this.request.query;
    if (pageSize) {
      if (+pageSize > PAGE_SIZE_LIMIT) {
        throw new HttpError(400, this.request.t('LIMIT_PAGESIZE'));
      }
    }
    if (status) {
      if (!UserStatusType.getList().includes(+status)) {
        throw new HttpError(400, this.request.t('INVALID_USER_STATUS'));
      }
    }
  }

  async findAllUsers(limit, offset, predicate) {
    try {
      const users = await this.user.findAndCountAll({
        limit,
        offset,
        ...predicate,
        distinct: true,
        attributes: { exclude: ['password'] },
        order: [['id', 'DESC']],
        raw: true,
      });
      return users;
    } catch (error) {
      this.logger.error('Error occurred in findAllUsers ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async findUserByID(userID) {
    try {
      const users = await this.user.findAll({
        where: {
          cognito_uid: userID,
        },
      });
      if (users && users.length) {
        const data = mapResponseData(users);
        await setDataIntoCache(`${redisKey}-${userID}`, {
          data,
        });
        const filteredResult = filterResponseData(data);
        return filteredResult;
      }
      return null;
    } catch (error) {
      this.logger.error('Error occurred in findUserByID ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    let usersData;
    const { pageIndex, pageSize } = this.request.query;
    const { headers } = this.request;
    this.validate();
    try {
      let msgCode = 'DATA_SUCCESS';
      let userID;
      if (headers.apptype != AppType.MicroService) {
        const loggedInUser = this.request.user;
        userID = loggedInUser.sub;
        await this.authorize(
          [Role.Alumni, Role.Superadmin, Role.Supervisor],
          loggedInUser
        );

        // set cookies in response object after authorization
        // Commenting it for now will look it in 2.3
        // this.request.res.cookie('cognito_id', userID, {
        //   domain: 'mystoriesmatter.com',
        //   httpOnly: true,
        //   secure: true,
        //   sameSite: 'strict',
        //   maxAge: 3600000,
        // });
        // this.request.res.cookie('cognito_id_msm', userID, {
        //   domain: '.mystoriesmatter.com',
        //   httpOnly: true,
        //   secure: false,
        //   sameSite: 'lax',
        //   maxAge: 3600000,
        // });
      } else {
        // For the internal service call, userid should pass in the request headers
        userID = headers.userid;
      }

      const { limit, offset } = generalUtils.getPagination(pageIndex, pageSize);
      const { userId } = this.request.params;
      const { status } = this.request.query;

      let data = [];
      if (userId) {
        const userIDs = userId.trim().split(',');
        for (let i = 0; i < userIDs.length; i += 1) {
          const key = userIDs[i];
          // eslint-disable-next-line no-await-in-loop
          const cachedResult = await getCachedData(`${redisKey}-${key}`);
          if (cachedResult) {
            this.logger.debug(`serving key: ${redisKey}-${key} from cache`);
            const filteredResult = filterResponseData(cachedResult.data);
            data.push(filteredResult[0]);
          } else {
            // eslint-disable-next-line no-await-in-loop
            const result = await this.findUserByID(key);
            // const filteredResult = filterResponseData(result);
            if (result) data.push(result[0]);
          }
        }
        return {
          data,
          msgCode,
        };
      }

      const predicate = {
        where: {
          cognito_uid: userID,
        },
      };

      if (userId) {
        const userIDs = userId.trim().split(',');
        predicate.where = {
          cognito_uid: userIDs,
        };
      }
      if (status) {
        predicate.where = {
          status,
        };
      }

      const key = userID;
      if (userID) {
        const cachedResult = await getCachedData(`${redisKey}-${key}`);
        if (cachedResult) {
          this.logger.debug(`serving key: ${redisKey}-${key} from cache`);
          data = cachedResult;
          return {
            data: cachedResult.data,
            users: cachedResult.users,
            msgCode,
          };
        }
      }

      const users = await this.findAllUsers(limit, offset, predicate);
      usersData = generalUtils.getPagingData(users, pageIndex, limit);
      data = mapResponseData(usersData.dataItems);
      if (data && data.length) {
        if (userID) {
          await setDataIntoCache(`${redisKey}-${key}`, {
            data,
          });
        }
        msgCode = 'DATA_SUCCESS';
      } else {
        msgCode = 'NO_DATA_FOUND';
      }
      return { data, page: usersData.page, msgCode };
    } catch (error) {
      this.logger.error('Error occurred in GetUsersUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new GetUsersUseCase(request, response, User);
    return useCase;
  }
};
