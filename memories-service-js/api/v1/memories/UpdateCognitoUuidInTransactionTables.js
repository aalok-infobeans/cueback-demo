const BaseUseCase = require('../../BaseUseCase');
const Role = require('../../../common/enumerations/Role');
const AppType = require('../../../common/enumerations/AppType');
const {
  updateCognitoUIDInMemoryDb,
} = require('../../../scripts/UpdateCognitoUuids');

module.exports = class UpdateCognitoUuidInTransactionTables extends (
  BaseUseCase
) {
  constructor(request, response) {
    super(request, response);
    this.logger = this.logger.getContext('', {
      file: 'UpdateCognitoUuidInTransactionTables.js',
    });
  }

  async execute() {
    try {
      let userID;
      const { headers } = this.request;
      if (headers.apptype != AppType.MicroService) {
        const loggedInUser = this.request.user;
        userID = loggedInUser.sub;
        await this.authorize(
          [Role.Alumni, Role.Superadmin, Role.Supervisor],
          loggedInUser,
          headers
        );
      }
      const { newCognitoUid, temporaryCognitoUid } = this.request.body;
      const reqData = {
        newCognitoUid,
        temporaryCognitoUid,
      };
      await updateCognitoUIDInMemoryDb(reqData);
      return { data: {}, msgCode: 'DATA_SUCCESS' };
    } catch (error) {
      this.logger.error(
        'Error occurred in UpdateCognitoUuidInTransactionTables ::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    return new UpdateCognitoUuidInTransactionTables(request, response);
  }
};
