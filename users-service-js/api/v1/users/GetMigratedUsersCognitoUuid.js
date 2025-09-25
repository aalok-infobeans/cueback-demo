const BaseUseCase = require('../../BaseUseCase');
const { fetchMigratedUsersID } = require('../../../query/rawQuery');

module.exports = class GetMigratedUsersCognitoUuid extends BaseUseCase {
  constructor(request, response) {
    super(request, response);
    this.logger = this.logger.getContext('', {
      file: 'GetMigratedUsersCognitoUuid.js',
    });
  }

  async getMigratedUsersCognitoUuid() {
    try {
      const result = await fetchMigratedUsersID();
      return result;
    } catch (error) {
      this.logger.error('Error occurred in getMigratedUsersCognitoUuid ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    try {
      let data = [];
      let msgCode = 'NO_RECORD_FOUND';
      const userData = await this.getMigratedUsersCognitoUuid();
      if (userData && userData.length) {
        const userIDs = userData.map((item) => item.cognito_uid);
        data = userIDs;
        msgCode = 'DATA_SUCCESS';
      }
      return { data, msgCode };
    } catch (error) {
      this.logger.error('Error occurred in GetMigratedUsersCognitoUuid ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new GetMigratedUsersCognitoUuid(request, response);
    return useCase;
  }
};
