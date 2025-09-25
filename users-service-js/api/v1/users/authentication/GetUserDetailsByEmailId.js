const BaseUseCase = require('../../../BaseUseCase');
const { User } = require('../../../../models');
const Cognito = require('../../../../services/cognito/CognitoAuthControls');

module.exports = class GetUserDetailsByEmailId extends BaseUseCase {
  constructor(request, response, user, cognito) {
    super(request, response);
    this.user = user;
    this.cognito = cognito;
    this.logger = this.logger.getContext('', {
      file: 'GetUserDetailsByEmailId.js',
    });
  }

  async findUserByEmail(emailArr) {
    try {
      const userDetailObj = await this.user.findAll({
        where: { primary_email: emailArr },
        attributes: ['cognito_uid', 'is_collection_shared', 'primary_email'],
        raw: true,
      });
      return userDetailObj;
    } catch (error) {
      this.logger.error('Error occurred in findUserByEmail ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    const { userEmail } = this.request.params;
    try {
      let result;
      const msgCode = 'DATA_SUCCESS';
      if (userEmail) {
        const emailArr = userEmail.trim().split(',');
        // eslint-disable-next-line no-await-in-loop
        result = await this.findUserByEmail(emailArr);
      }
      return {
        data: result,
        msgCode,
      };
    } catch (error) {
      this.logger.error('Error occurred in GetUserDetailsByEmailId ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new GetUserDetailsByEmailId(
      request,
      response,
      User,
      Cognito
    );
    return useCase;
  }
};
