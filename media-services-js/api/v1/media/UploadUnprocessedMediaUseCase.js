/* eslint-disable no-await-in-loop */
const Role = require('../../../common/enumerations/Role');
const BaseUseCase = require('../../BaseUseCase');

const { getPreSignedUrl, upload } = require('../../../services/s3/s3');

module.exports = class UploadUnprocessedMediaUseCase extends BaseUseCase {
  constructor(request, response) {
    super(request, response);
    this.logger = this.logger.getContext('', {
      file: 'UploadUnprocessedMediaUseCase.js',
    });
  }

  validate() {}

  async execute() {
    const { files, body, headers } = this.request;
    const loggedInUser = this.request.user;
    await this.authorize(
      [Role.Alumni, Role.Superadmin, Role.Supervisor],
      loggedInUser,
      headers
    );
    try {
      const preSignedUrls = [];
      for (let i = 0; i < files.length; i += 1) {
        const unprocessedMediaInfo = await upload(files[i]);
        const preSignedUrl = await getPreSignedUrl(
          unprocessedMediaInfo.Bucket,
          unprocessedMediaInfo.Key
        );
        preSignedUrls.push(preSignedUrl);
      }

      return { data: { preSignedUrls }, msgCode: 'PRESIGNED_URL_GENERATED' };
    } catch (error) {
      this.logger.error('Error occurred in UploadUnprocessedMediaUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new UploadUnprocessedMediaUseCase(request, response);
    return useCase;
  }
};
