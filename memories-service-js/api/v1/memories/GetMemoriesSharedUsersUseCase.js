const { MemoryShare } = require('../../../models');
const BaseUseCase = require('../../BaseUseCase');
const AppType = require('../../../common/enumerations/AppType');
const Role = require('../../../common/enumerations/Role');

const { decodeHashIDToSequenceID } = require('../../../core/hashidUtils');

module.exports = class GetMemoriesSharedUsersUseCase extends BaseUseCase {
  constructor(request, response, memoryShare) {
    super(request, response);
    this.memoryShare = memoryShare;
    this.logger = this.logger.getContext('', {
      file: 'GetMemoriesSharedUsersUseCase.js',
    });
  }

  async getMemoryShareDetails(memoryID) {
    const memoryShares = await this.memoryShare.findAll({
      where: {
        memory_id: memoryID,
      },
      attributes: ['user_id'],
    });
    // Extracting the user_ids into an array
    const userIds = memoryShares.map((memoryShare) => memoryShare.user_id);

    return userIds;
  }

  async execute() {
    const { headers } = this.request;
    try {
      if (headers.apptype != AppType.MicroService) {
        const loggedInUser = this.request.user;
        await this.authorize(
          [Role.Alumni, Role.Superadmin, Role.Supervisor],
          loggedInUser,
          headers
        );
      }
      const { memoryID } = this.request.params;
      const [decodedMemoryId] = await decodeHashIDToSequenceID(memoryID);
      const memoryShares = await this.getMemoryShareDetails(decodedMemoryId);
      return { data: memoryShares, msgCode: 'DATA_SUCCESS' };
    } catch (error) {
      this.logger.error('Error occurred in GetMemoriesSharedUsersUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    return new GetMemoriesSharedUsersUseCase(request, response, MemoryShare);
  }
};
