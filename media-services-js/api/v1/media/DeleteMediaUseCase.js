const BaseUseCase = require('../../BaseUseCase');
const { Media } = require('../../../models');
const Role = require('../../../common/enumerations/Role');
const AppType = require('../../../common/enumerations/AppType');

module.exports = class DeleteMediaUseCase extends BaseUseCase {
  constructor(request, response, media) {
    super(request, response);
    this.media = media;
    this.logger = this.logger.getContext('', {
      file: 'DeleteMediaUseCase.js',
    });
  }

  validate() {}

  async softDeleteMediaFromDb(mediaId) {
    const result = await this.media.update(
      { is_deleted: true },
      { where: { id: mediaId } }
    );
    return result;
  }

  async execute() {
    const { mediaId } = this.request.params;
    const { headers } = this.request;
    if (headers.apptype != AppType.MicroService) {
      const loggedInUser = this.request.user;
      await this.authorize(
        [Role.Alumni, Role.Superadmin, Role.Supervisor],
        loggedInUser,
        headers
      );
    }
    try {
      const affectedRecords = await this.softDeleteMediaFromDb(mediaId);
      let msgCode;
      const data = { entriesUpdated: affectedRecords };
      if (affectedRecords > 0) {
        msgCode = 'SOFT_DELETE_SUCCESS';
      } else {
        msgCode = 'NO_MATCHING_MEDIA';
      }
      return { msgCode, data };
    } catch (error) {
      this.logger.error(
        'Error occured in SoftDeleteMediaByContentIdUseCase :: '
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new DeleteMediaUseCase(request, response, Media);
    return useCase;
  }
};
