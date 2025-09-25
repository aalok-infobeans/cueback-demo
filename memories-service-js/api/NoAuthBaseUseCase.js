const HttpError = require('standard-http-error');
const UseCaseInterface = require('./UseCaseInterface');
const AppType = require('../common/enumerations/AppType');
const Platform = require('../common/enumerations/PlatformType');
const contextLogger = require('../core/logger');

module.exports = class NoAuthBaseUseCase extends UseCaseInterface {
  constructor(request, response) {
    super();
    this.request = request;
    this.response = response;
    this.logger = contextLogger;
    this.localLogger = contextLogger.getContext('', {
      file: 'NoAuthBaseUseCase.js',
    });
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
        const message = error.message || error.statusMessage;
        const code =
          error.code || error.statusCode ? error.code || error.statusCode : 400;
        const data = { code, message };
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
