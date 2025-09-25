const Role = require('../../../common/enumerations/Role');
const BaseUseCase = require('../../BaseUseCase');
const { Media } = require('../../../models');
const AppType = require('../../../common/enumerations/AppType');
const {
  mapUnproccessedRequestForCelebrationOfLifeContent,
  mapDbToResponseData,
} = require('../../../core/mediaUtils');

module.exports = class UploadMediaForCelebrationOfLifeContentUseCase extends (
  BaseUseCase
) {
  constructor(request, response, media) {
    super(request, response);
    this.media = media;
    this.logger = this.logger.getContext('', {
      file: 'UploadMediaForCelebrationOfLifeContentUseCase.js',
    });
  }

  validate() {}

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
      const mappedObjectsForDb =
        mapUnproccessedRequestForCelebrationOfLifeContent(body);
      let dbResponse = await this.media.bulkCreate(mappedObjectsForDb);
      dbResponse = dbResponse.map((item) => item.dataValues);
      const responseData = mapDbToResponseData(dbResponse);
      const msgCode = 'DATA_SUCCESS';
      return { data: responseData, msgCode };
    } catch (error) {
      this.logger.error(
        'Error occurred in UploadMediaForCelebrationOfLifeContentUseCase ::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new UploadMediaForCelebrationOfLifeContentUseCase(
      request,
      response,
      Media
    );
    return useCase;
  }
};
