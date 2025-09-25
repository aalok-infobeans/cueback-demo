const BaseUseCase = require('../../BaseUseCase');
const { Media } = require('../../../models');
const { mapDbToResponseData } = require('../../../core/mediaUtils');

const Role = require('../../../common/enumerations/Role');
const AppType = require('../../../common/enumerations/AppType');

module.exports = class GetMediaByContentIdUseCase extends BaseUseCase {
  constructor(request, response, media) {
    super(request, response);
    this.media = media;
    this.logger = this.logger.getContext('', {
      file: 'GetMediaByContentIdUseCase.js',
    });
  }

  validate() {}

  async getAllMediaFromDbForContentId(predicate) {
    const media = await this.media.findAll({
      ...predicate,
      attributes: { exclude: ['metadata'] },
    });
    return media;
  }

  async execute() {
    try {
      const { contentID } = this.request.params;
      const { headers } = this.request;
      if (headers.apptype != AppType.MicroService) {
        const loggedInUser = this.request.user;
        await this.authorize(
          [Role.Alumni, Role.Superadmin, Role.Supervisor],
          loggedInUser,
          headers
        );
      }

      const predicate = {
        where: {
          is_deleted: false,
        },
      };
      if (contentID) {
        predicate.where.content_id = contentID;
      }

      const media = await this.getAllMediaFromDbForContentId(predicate);

      let msgCode;
      let responseData;
      if (media && media.length) {
        responseData = mapDbToResponseData(media);
        msgCode = 'DATA_SUCCESS';
      } else {
        msgCode = 'NO_DATA_FOUND';
      }
      return { data: responseData, msgCode };
    } catch (error) {
      this.logger.error('Error occurred in GetMediaByContentIdUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new GetMediaByContentIdUseCase(request, response, Media);
    return useCase;
  }
};
