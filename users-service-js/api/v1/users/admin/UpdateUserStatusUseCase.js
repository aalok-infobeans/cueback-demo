const HttpError = require('standard-http-error');
const BaseUseCase = require('../../../BaseUseCase');
const Cognito = require('../../../../services/cognito/CognitoAuthControls');
const UserStatus = require('../../../../common/enumerations/UserStatus');
const UserStatusType = require('../../../../common/enumerations/UserStatusType');
const Role = require('../../../../common/enumerations/Role');
const { User } = require('../../../../models');
const {
  mapUpdateUserStatusData,
  mapResponseData,
} = require('../../../../core/usersUtils');
const {
  setDataIntoCache,
  deleteCachedData,
} = require('../../../../core/redisUtils');

const { envData } = require('../../../../config/config');

const { CACHE_PREFIX } = envData;
const redisKey = `${CACHE_PREFIX}-Users`;

module.exports = class UpdateUserStatusUseCase extends BaseUseCase {
  constructor(request, response, cognito, user) {
    super(request, response);
    this.cognito = cognito;
    this.user = user;
    this.logger = this.logger.getContext('', {
      file: 'UpdateUserStatusUseCase.js',
    });
  }

  validate(action) {
    if (!UserStatus.getList().includes(action)) {
      throw new HttpError(400, this.request.t('INVALID_ACTION'));
    }
  }

  async updateUserStatusInDB(action, user) {
    const { Username } = user;
    let userStatus;
    if (action === UserStatus.Disable) {
      userStatus = UserStatusType.InActive;
    } else {
      userStatus = UserStatusType.Active;
    }
    try {
      const result = await this.user.update(
        { status: userStatus },
        {
          where: {
            cognito_uid: Username,
          },
        }
      );
      return result;
    } catch (error) {
      this.logger.error('Error occurred in updateUserProfile ::');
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

  async getUserUid(email) {
    try {
      const response = await this.cognito.getUserDetails(email);
      return response;
    } catch (error) {
      this.logger.error('Error occurred in getUserUid ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    try {
      let msgCode;
      const { body } = this.request;
      const loggedInUser = this.request.user;
      const { email } = body;
      await this.authorize([Role.Superadmin, Role.Supervisor], loggedInUser);
      const requestData = mapUpdateUserStatusData(body);
      const { action } = this.request.params;
      this.validate(action);
      const response = await this.cognitoUpdateUserStatus(
        action,
        requestData,
        email
      );

      const { Username } = await this.getUserUid(email);
      if (action === UserStatus.Disable) {
        await deleteCachedData(`${redisKey}-${Username}`);
        msgCode = 'USER_DISABLED';
      } else {
        await this.getUserAndCacheIt(Username);
        msgCode = 'USER_ENABLED';
      }
      return { data: response, msgCode };
    } catch (error) {
      this.logger.error('Error occurred in UpdateUserStatusUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async cognitoUpdateUserStatus(action, requestData, email) {
    try {
      const response = await this.cognito.updateUserStatus(action, requestData);
      const userDetails = await this.cognito.getUserDetails(email);
      await this.updateUserStatusInDB(action, userDetails);
      return response;
    } catch (error) {
      this.logger.error('Error occurred in cognitoUpdateUserStatus ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new UpdateUserStatusUseCase(
      request,
      response,
      Cognito,
      User
    );
    return useCase;
  }
};
