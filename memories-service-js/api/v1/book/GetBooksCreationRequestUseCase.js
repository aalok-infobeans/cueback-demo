const sequelize = require('sequelize');
const BaseUseCase = require('../../BaseUseCase');
const { MemoryBook, MemoryBookMapper } = require('../../../models');
const Role = require('../../../common/enumerations/Role');
const { mapBookCreationRequests } = require('../../../core/bookUtils');

module.exports = class GetBooksCreationRequestUseCase extends BaseUseCase {
  constructor(request, response, memorybook, memorybookmapper) {
    super(request, response);
    this.memorybook = memorybook;
    this.memorybookmapper = memorybookmapper;
    this.logger = this.logger.getContext('', {
      file: 'GetBooksCreationRequestUseCase.js',
    });
  }

  async getBookCreationRequest(userID) {
    try {
      const response = await this.memorybook.findAll({
        where: { user_id: userID },
        attributes: {
          include: [
            [
              sequelize.fn('COUNT', sequelize.col('MemoryBookMappers.id')),
              'memoryCount',
            ],
          ],
        },
        include: [
          {
            model: MemoryBookMapper,
            // Count the number of memories in each book
            attributes: [],
          }, // Exclude the join table from the results
        ],
        group: ['MemoryBook.id'], // Group by book id
        raw: true,
      });
      const mappedData = mapBookCreationRequests(response);
      return mappedData;
    } catch (error) {
      this.logger.error('Error occurred in getBookCreationRequest ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    const loggedInUser = this.request.user;
    const { headers } = this.request;

    await this.authorize(
      [Role.Alumni, Role.Superadmin, Role.Supervisor],
      loggedInUser,
      headers
    );
    const userID = loggedInUser.sub;

    try {
      const resultData = await this.getBookCreationRequest(userID);

      return {
        data: resultData,
        msgCode: 'DATA_SUCCESS',
      };
    } catch (error) {
      this.logger.error('Error occurred in GetBooksCreationRequestUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new GetBooksCreationRequestUseCase(
      request,
      response,
      MemoryBook,
      MemoryBookMapper
    );
    return useCase;
  }
};
