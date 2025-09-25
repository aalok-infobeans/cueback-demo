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
  }

  validate() {}

  async executeAndHandleErrors() {
    let customErrorCode = '';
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

      // Todo :
      // Can  app version etc and throw the error as per the validations
      // Save addAuditTrail in DB to know what happens with request failure

      const response = await this.execute();
      const msg = this.request.t(response.msgCode) || 'Success ok';
      let code = 200;
      if (
        response.msgCode === 'NOT_FOUND' ||
        response.msgCode.includes('NOT_FOUND')
      ) {
        code = 404;
      }
      if (
        response.msgCode === 'ACCEPTED' ||
        response.msgCode.includes('ACCEPTED')
      ) {
        code = 202;
      }
      const data = { data: response.data, message: msg, code };
      if (response.page) {
        data.page = response.page;
      }
      if (response.count) {
        data.count = response.count;
      }
      this.response.status(code).json(data);
    } catch (error) {
      if (error != null) {
        let message = error.message || error.statusMessage;
        let code =
          error.code || error.statusCode ? error.code || error.statusCode : 400;

        if (typeof error.code === 'string') {
          if (error.code === 'FALLBACK_TRIGGERED') {
            code = 500;
          } else {
            code = 400;
          }
          customErrorCode = error.code;
        }
        if (customErrorCode === 'AccessDeniedException') {
          message = this.request.t('API_ERROR');
        }
        const data = { code, message, customErrorCode };
        this.response.status(code >= 100 && code < 600 ? code : 500).json(data);
      } else {
        const message = this.request.t('UNABLE_TO_PROCESS');
        const data = {
          code: 400,
          message,
        };

        this.response.status(400).json(data);
      }
    }
  }
};
