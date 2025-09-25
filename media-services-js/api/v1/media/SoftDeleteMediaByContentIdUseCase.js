const BaseUseCase = require('../../BaseUseCase');
const { Media } = require('../../../models');

const Role = require('../../../common/enumerations/Role');

module.exports = class SoftDeleteMediaByContentIdUseCase extends BaseUseCase {
  constructor(request, response, media) {
    super(request, response);
    this.media = media;
    this.logger = this.logger.getContext('', {
      file: 'SoftDeleteMediaByContentIdUseCase.js',
    });
  }

  validate() {}

  async softDeleteMediaFromDb(contentID) {
    const result = await this.media.update(
      { is_deleted: true },
      { where: { content_id: contentID } }
    );
    return result;
  }

  async execute() {
    const { contentID } = this.request.params;
    const loggedInUser = this.request.user;
    await this.authorize(
      [Role.Alumni, Role.Superadmin, Role.Supervisor],
      loggedInUser
    );

    try {
      const affectedRecords = await this.softDeleteMediaFromDb(contentID);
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
    const useCase = new SoftDeleteMediaByContentIdUseCase(
      request,
      response,
      Media
    );
    return useCase;
  }
};
