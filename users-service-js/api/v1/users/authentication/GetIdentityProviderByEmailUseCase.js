const HttpError = require('standard-http-error');
const BaseUseCase = require('../../../BaseUseCase');
const { User } = require('../../../../models');
const Cognito = require('../../../../services/cognito/CognitoAuthControls');
const { mapUserData } = require('../../../../core/usersUtils');

module.exports = class GetIdentityProviderByEmailUseCase extends BaseUseCase {
  constructor(request, response, user, cognito) {
    super(request, response);
    this.user = user;
    this.cognito = cognito;
    this.logger = this.logger.getContext('', {
      file: 'GetIdentityProviderByEmailUseCase.js',
    });
  }

  validate(emailID) {
    const reg = /[a-zA-Z0-9.]*@[a-z]*[.a-z]*/;
    const isValidEmail = reg.test(emailID);
    if (!isValidEmail) {
      throw new HttpError(400, this.request.t('INVALID_EMAIL'));
    }
    if (!emailID) {
      throw new HttpError(400, this.request.t('EMAILID_REQUIRED'));
    }
  }

  async findUser(emailID) {
    try {
      const userDetailObj = await this.user.findOne({
        where: {
          primary_email: emailID,
        },
        attributes: ['provider_name', 'is_migrated', 'status'],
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
    const { emailID } = this.request.query;
    this.validate(emailID);
    try {
      let data = {};
      let msgCode = 'DATA_SUCCESS';
      const usersData = await this.findUser(emailID);
      if (usersData && usersData != null) {
        const mappedData = mapUserData(usersData);
        data = mappedData;
      } else {
        msgCode = 'NO_USER';
      }
      return {
        data,
        msgCode,
      };
    } catch (error) {
      this.logger.error(
        'Error occurred in GetIdentityProviderByEmailUseCase ::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new GetIdentityProviderByEmailUseCase(
      request,
      response,
      User,
      Cognito
    );
    return useCase;
  }
};
