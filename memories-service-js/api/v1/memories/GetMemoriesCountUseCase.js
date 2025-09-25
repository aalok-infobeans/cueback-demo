const sequelize = require('sequelize');
const BaseUseCase = require('../../BaseUseCase');
const { Memory } = require('../../../models');
const Role = require('../../../common/enumerations/Role');
const AppType = require('../../../common/enumerations/AppType');

module.exports = class GetMemoriesCountUseCase extends BaseUseCase {
  constructor(request, response, memory) {
    super(request, response);
    this.memory = memory;
    this.logger = this.logger.getContext('', {
      file: 'GetMemoriesCountUseCase.js',
    });
  }

  async getMemoriesCount(userIDs) {
    try {
      // get memories count for all userIDs which match with owner_id column
      const memoriesCountPerUser = await this.memory.findAll({
        attributes: [
          ['owner_id', 'userID'],
          [sequelize.fn('COUNT', sequelize.col('id')), 'memoriesCount'],
        ],
        where: {
          owner_id: {
            [sequelize.Op.in]: userIDs,
          },
          status: {
            [sequelize.Op.in]: [1, 2],
          },
        },
        group: ['owner_id'],
        raw: true,
      });

      return memoriesCountPerUser;
    } catch (error) {
      this.logger.error('Error occurred in getMemoriesCount ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    const { headers } = this.request;
    if (headers.apptype != AppType.MicroService) {
      throw new Error('Unauthorized');
    }
    try {
      let msgCode;

      const { userIDs } = this.request.body;
      const response = await this.getMemoriesCount(userIDs);

      return {
        data: response,
        msgCode: `DATA_SUCCESS`,
      };
    } catch (error) {
      this.logger.error('Error occurred in execute ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    return new GetMemoriesCountUseCase(request, response, Memory);
  }
};
