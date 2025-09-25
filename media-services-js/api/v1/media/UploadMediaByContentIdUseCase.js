const Role = require('../../../common/enumerations/Role');
const BaseUseCase = require('../../BaseUseCase');
const { Media } = require('../../../models');
const {
  mapUnprocessedReuqestBody,
  mapDbToResponseData,
} = require('../../../core/mediaUtils');
const AppType = require('../../../common/enumerations/AppType');

// this endpoint is responsible to store inline media content from
// createMemory to media DB.
// The rows in media DB will have is_processed flag as 'false'.
// These rows will later be picked by cronJob and mediaProcessorLambda would be
// executed on that.
module.exports = class UploadMediaByContentIdUseCase extends BaseUseCase {
  constructor(request, response, media) {
    super(request, response);
    this.media = media;
    this.logger = this.logger.getContext('', {
      file: 'UploadMediaByContentIdUseCase.js',
    });
  }

  validate() {}

  async bulkStoreMediaInDb(mappedObjectsForDb) {
    const dbResponse = await this.media.bulkCreate(mappedObjectsForDb);
    return dbResponse;
  }

  async execute() {
    const { body, headers } = this.request;
    if (headers.apptype != AppType.MicroService) {
      const loggedInUser = this.request.user;
      await this.authorize(
        [Role.Alumni, Role.Superadmin, Role.Supervisor],
        loggedInUser,
        headers
      );
    }
    try {
      const mappedObjectsForDb = mapUnprocessedReuqestBody(body);

      let dbResponse = await this.bulkStoreMediaInDb(mappedObjectsForDb);
      dbResponse = dbResponse.map((item) => item.dataValues);
      const responseData = mapDbToResponseData(dbResponse);
      const msgCode = 'DATA_SUCCESS';
      return { data: responseData, msgCode };
    } catch (error) {
      this.logger.error('Error occurred in UploadMediaByContentIdUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new UploadMediaByContentIdUseCase(request, response, Media);
    return useCase;
  }
};
