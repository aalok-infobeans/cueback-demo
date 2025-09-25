const BaseUseCase = require('../../BaseUseCase');
const Role = require('../../../common/enumerations/Role');
const { searchDocuments } = require('../../../core/typesenseUtils');

module.exports = class SearchUseCase extends BaseUseCase {
  constructor(request, response) {
    super(request, response);

    this.logger = this.logger.getContext('', {
      file: 'SearchUseCase.js',
    });
  }

  async execute() {
    const { queryby, querytext, pageIndex, pageSize } = this.request.query;
    const { collectionName } = this.request.params;
    const loggedInUser = this.request.user;
    const { headers } = this.request;
    await this.authorize(
      [Role.Alumni, Role.Superadmin, Role.Supervisor],
      loggedInUser,
      headers
    );
    const userID = loggedInUser.sub;
    const queryObject = {
      querytext,
      queryby,
      collectionName,
      userID,
      pageIndex,
      pageSize,
    };

    try {
      const searchData = await searchDocuments(queryObject);
      return {
        data: searchData.searchResult,
        msgCode: 'DATA_SUCCESS',
        count: searchData.searchCount,
        page: searchData.page,
      };
    } catch (error) {
      this.logger.error('Error occurred in SearchUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new SearchUseCase(request, response);
    return useCase;
  }
};
