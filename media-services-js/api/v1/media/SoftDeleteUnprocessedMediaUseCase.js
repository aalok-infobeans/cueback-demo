const BaseUseCase = require('../../BaseUseCase');
const Role = require('../../../common/enumerations/Role');
const { Media } = require('../../../models');
const AppType = require('../../../common/enumerations/AppType');

module.exports = class SoftDeleteUnprocessedMediaUseCase extends BaseUseCase {
  constructor(request, response, media) {
    super(request, response);
    this.media = media;
    this.logger = this.logger.getContext('', {
      file: 'SoftDeleteUnprocessedMediaUseCase.js',
    });
  }

  validate() {}

  async markUnprocessedUrlsAsDeleted(contentID, unprocessedMediaToBeDeleted) {
    const unprocessedMediaUrls = unprocessedMediaToBeDeleted.map(
      (item) => `{"original":"${item}"}`
    );
    let numRowsUpdated = 0;
    try {
      numRowsUpdated = await Promise.all(
        unprocessedMediaUrls.map((mediaUrl) => {
          return Media.update(
            { is_deleted: true },
            { where: { content_id: contentID, media_path: mediaUrl } }
          );
        })
      );
    } catch (error) {
      this.logger.error('Error occured in markUnprocessedUrlsAsDeleted :');
      this.logger.error(error.stack);
      throw error;
    }
    return numRowsUpdated;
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
      const { contentID, unprocessedMediaToBeDeleted } = body;
      const numRowsUpdated = await this.markUnprocessedUrlsAsDeleted(
        contentID,
        unprocessedMediaToBeDeleted
      );
      const responseData = { numRowsUpdated };
      const msgCode = 'DATA_SUCCESS';
      return { data: responseData, msgCode };
    } catch (error) {
      this.logger.error('Error occurred in DeleteUnprocessedMediaUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new SoftDeleteUnprocessedMediaUseCase(
      request,
      response,
      Media
    );
    return useCase;
  }
};
