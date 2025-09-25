const BaseUseCase = require('../../../BaseUseCase');
const Cognito = require('../../../../services/cognito/CognitoAuthControls');
const { mapResendConfirmCodeData } = require('../../../../core/usersUtils');

module.exports = class ResendConfirmCodeUseCase extends BaseUseCase {
  constructor(request, response, cognito) {
    super(request, response);
    this.cognito = cognito;
    this.logger = this.logger.getContext('', {
      file: 'ResendConfirmCodeUseCase.js',
    });
  }

  async execute() {
    const { body } = this.request;
    const mappedData = mapResendConfirmCodeData(body);
    try {
      const response = await this.cognitoResendConfirmCode(mappedData);
      return { data: response, msgCode: 'CONFIRMATION_CODE_RESENT' };
    } catch (error) {
      this.logger.error('Error occurred in ResendConfirmCodeUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async cognitoResendConfirmCode(mappedData) {
    try {
      const response = await this.cognito.resendConfirmCode(mappedData);
      return response;
    } catch (error) {
      this.logger.error('Error occurred in cognitoResendConfirmCode::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new ResendConfirmCodeUseCase(request, response, Cognito);
    return useCase;
  }
};
