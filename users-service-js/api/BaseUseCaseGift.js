/* eslint-disable no-console */
const HttpError = require('standard-http-error');
const UseCaseInterface = require('./UseCaseInterface');
const AppType = require('../common/enumerations/AppType');
const Platform = require('../common/enumerations/PlatformType');
const UserStatusType = require('../common/enumerations/UserStatusType');
const { User } = require('../models');
const contextLogger = require('../core/logger');

module.exports = class BaseUseCase extends UseCaseInterface {
  constructor(request, response) {
    super();
    this.request = request;
    this.response = response;
    this.logger = contextLogger;
    this.localLogger = contextLogger.getContext('', {
      file: 'BaseUseCase.js',
    });
  }

  async getUserDetails(headersObj, userId) {
    const headers = headersObj;
    delete headers['content-length'];
    const getUserEndPoint = '/v1/users/userbyid/';
    try {
      const user = await this.callUserService({
        endPoint: `${getUserEndPoint}${userId}`,
        headers,
      });
      return user;
    } catch (error) {
      this.logger.error(
        'Error occurred in getUserDetails during User Service call ::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  async authorize(requiredRoleTypes, loggedInUser) {
    let role;
    const userData = await User.findOne({
      where: {
        cognito_uid: loggedInUser.sub,
        status: [UserStatusType.Active, UserStatusType.ActiveWithLimitedAccess],
      },
    });
    if (userData) role = userData.role_id;
    if (requiredRoleTypes.indexOf(role) == -1) {
      this.logger.error(
        `Error occurred in authorize :: ${this.request.t('FORBIDDEN')}`
      );
      throw new HttpError(
        this.request.t('FORBIDDEN_ERROR'),
        this.request.t('FORBIDDEN')
      );
    }
    return userData;
  }

  async authorizeLambda(header, username, password) {
    if (header?.username !== username || header?.password !== password) {
      console.log(
        'header',
        header?.username,
        '',
        header?.password,
        '',
        'from env',
        username,
        password
      );

      this.logger.error(
        `Error occurred in authorizeLambda :: ${this.request.t('FORBIDDEN')}`
      );
      throw new HttpError(
        this.request.t('FORBIDDEN_ERROR'),
        this.request.t('FORBIDDEN')
      );
    }
  }

  validate() {}

  async executeAndHandleErrors() {
    try {
      const startTime = new Date().toISOString();
      this.request.createdAt = startTime;
      this.appType = parseInt(this.request.headers.apptype, 10);
      this.platform = parseInt(this.request.headers.platform, 10);
      if (!AppType.getList().includes(this.appType)) {
        this.logger.error(
          `Error occurred in executeAndHandleErrors :: ${this.request.t(
            'APP_TYPE_EMPTY'
          )}`
        );
        throw new HttpError(400, this.request.t('APP_TYPE_EMPTY'));
      }
      if (!Platform.getList().includes(this.platform)) {
        this.logger.error(
          `Error occurred in executeAndHandleErrors :: ${this.request.t(
            'PLATFORM_EMPTY'
          )}`
        );
        throw new HttpError(400, this.request.t('PLATFORM_EMPTY'));
      }

      // Call the execute method and wait for the response
      const response = await this.execute();

      // Prepare success message
      const msg = this.request.t(response.msgCode) || 'Success ok';
      let code = 200;

      // Set code based on response
      if (
        response.msgCode === 'NOT_FOUND' ||
        response.msgCode.includes('NOT_FOUND')
      ) {
        code = 404;
      } else if (
        response.msgCode === 'ACCEPTED' ||
        response.msgCode.includes('ACCEPTED')
      ) {
        code = 202;
      }

      // Create response data
      const data = { data: response.data, message: msg, code };
      if (response.page) {
        data.page = response.page;
      }
      if (response.count) {
        data.count = response.count;
      }

      // Send the response
      this.response.status(code).json(data);
    } catch (error) {
      // Handle errors by sending the error response
      this.response
        .status(500)
        .json({ error: error.message || 'Unknown error' });
      this.logger.error('Error in executeAndHandleErrors:', error.stack);
    }
  }
};
