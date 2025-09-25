const BaseUseCase = require('../../BaseUseCase');
const Role = require('../../../common/enumerations/Role');
const { recenSearchDocuments } = require('../../../core/typesenseUtils');

module.exports = class RecentSearchUseCase extends BaseUseCase {
  constructor(request, response) {
    super(request, response);

    this.logger = this.logger.getContext('', {
      file: 'RecentSearchUseCase.js',
    });
  }

  async execute() {
    const loggedInUser = this.request.user;
    const { headers } = this.request;
    await this.authorize(
      [Role.Alumni, Role.Superadmin, Role.Supervisor],
      loggedInUser,
      headers
    );
    const userID = loggedInUser.sub;
    const queryObject = {
      userID,
    };

    try {
      const searchData = await recenSearchDocuments(queryObject);
      return {
        data: searchData,
        msgCode: 'DATA_SUCCESS',
      };
    } catch (error) {
      this.logger.error('Error occurred in RecentSearchUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new RecentSearchUseCase(request, response);
    return useCase;
  }
};
