const BaseUseCase = require('../../BaseUseCase');
const { Memory } = require('../../../models');
const Sequelize = require('../../../models');
const Role = require('../../../common/enumerations/Role');
const { createPopularPromptObject } = require('../../../core/memoryUtils');
const AppType = require('../../../common/enumerations/AppType');

module.exports = class GetPopularPromptUseCase extends BaseUseCase {
  constructor(request, response, memory) {
    super(request, response);
    this.memory = memory;
    this.logger = this.logger.getContext('', {
      file: 'GetPopularPromptUseCase.js',
    });
  }

  async getPopularPromptIDs() {
    try {
      const promptID = await this.memory.findAll({
        attributes: [
          'prompt_id',
          [
            Sequelize.sequelize.fn(
              'COUNT',
              Sequelize.sequelize.col('prompt_id')
            ),
            'memory_count',
          ],
        ],
        group: 'prompt_id',
        order: [[Sequelize.sequelize.literal('memory_count'), 'DESC']],
        raw: true,
      });

      return promptID;
    } catch (error) {
      this.logger.error('Error occurred in getPopularPromptIDs ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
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
      let msgCode;
      const response = await this.getPopularPromptIDs();
      const popularPromptIDs = createPopularPromptObject(response);
      if (popularPromptIDs && popularPromptIDs.length) {
        msgCode = 'DATA_SUCCESS';
      } else {
        msgCode = 'RECORD_NOT_FOUND';
      }
      return {
        data: popularPromptIDs,
        msgCode,
      };
    } catch (error) {
      this.logger.error('Error occurred in GetPopularPromptUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new GetPopularPromptUseCase(request, response, Memory);
    return useCase;
  }
};
