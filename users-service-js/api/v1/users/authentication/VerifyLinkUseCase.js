const HttpError = require('standard-http-error');
const moment = require('moment');
const BaseUseCase = require('../../../BaseUseCase');
const Cognito = require('../../../../services/cognito/CognitoAuthControls');
const { User } = require('../../../../models');

module.exports = class VerifyLinkUseCase extends BaseUseCase {
  constructor(request, response, cognito, user) {
    super(request, response);
    this.cognito = cognito;
    this.user = user;
    this.logger = this.logger.getContext('', {
      file: 'VerifyLinkUseCase.js',
    });
  }

  async execute() {
    const { body } = this.request;
    const { token } = body;
    const decryptedData = atob(token);
    const result = decryptedData.split(':');
    const [username, linkExpirationTime] = result;
    const currentTime = moment(Date.now()).unix();

    try {
      if (currentTime > +linkExpirationTime) {
        throw new HttpError(400, this.request.t('LINK_EXPIRED'));
      } else {
        return { data: {}, msgCode: 'VALID_LINK' };
      }
    } catch (error) {
      this.logger.error(
        `Error occurred in VerifyLinkUseCase where username ${username}`
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new VerifyLinkUseCase(request, response, Cognito, User);
    return useCase;
  }
};
