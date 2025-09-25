const BaseUseCase = require('../../../BaseUseCase');
const { User } = require('../../../../models');

module.exports = class UpdateCollectionSharedStatus extends BaseUseCase {
  constructor(request, response, user) {
    super(request, response);
    this.user = user;
    this.logger = this.logger.getContext('', {
      file: 'UpdateCollectionSharedStatus.js',
    });
  }

  async updateUserCollectionRecord(userID) {
    try {
      const response = await this.user.update(
        {
          is_collection_shared: true,
        },
        { where: { cognito_uid: userID } }
      );
      return response;
    } catch (error) {
      this.logger.error('Error occurred in updateUserCollectionRecord::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    const requestBody = this.request.body;
    const { cognitoID } = requestBody;
    try {
      const data = [];
      if (cognitoID) {
        for (let i = 0; i < cognitoID.length; i += 1) {
          const userID = cognitoID[i];
          // eslint-disable-next-line no-await-in-loop
          await this.updateUserCollectionRecord(userID);
        }
      }
      return { data, msgCode: 'COLLECTION_DETAILS_UPDATED' };
    } catch (error) {
      this.logger.error('Error occurred in UpdateCollectionSharedStatus ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new UpdateCollectionSharedStatus(request, response, User);
    return useCase;
  }
};
