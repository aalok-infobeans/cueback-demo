const BaseUseCase = require('../../BaseUseCase');
const { MemoryBook, MemoryBookMapper } = require('../../../models');
const Role = require('../../../common/enumerations/Role');
const { mapBookAndMemoriesData } = require('../../../core/bookUtils');
const { decodeHashIDToSequenceID } = require('../../../core/hashidUtils');

module.exports = class GetBookAndMemoryUseCase extends BaseUseCase {
  constructor(request, response, memorybook, memorybookmapper) {
    super(request, response);
    this.memorybook = memorybook;
    this.memorybookmapper = memorybookmapper;
    this.logger = this.logger.getContext('', {
      file: 'GetBookAndMemoryUseCase.js',
    });
  }

  async getBookAndMemoires(userID, bookID) {
    try {
      const bookData = await this.memorybook.findOne({
        where: { user_id: userID, id: bookID },
        raw: true,
      });
      const bookMemoryData = await this.memorybookmapper.findAll({
        where: { book_id: bookID },
        raw: true,
      });
      const mappedData = mapBookAndMemoriesData(bookData, bookMemoryData);
      return mappedData;
    } catch (error) {
      this.logger.error('Error occurred in getBookAndMemoires ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    const loggedInUser = this.request.user;
    const { headers } = this.request;
    const { bookID } = this.request.params;
    await this.authorize(
      [Role.Alumni, Role.Superadmin, Role.Supervisor],
      loggedInUser,
      headers
    );
    const userID = loggedInUser.sub;
    const decodeBookID = decodeHashIDToSequenceID(bookID);
    const [decodedBookID] = decodeBookID;
    try {
      const resultData = await this.getBookAndMemoires(userID, decodedBookID);

      return {
        data: resultData,
        msgCode: 'DATA_SUCCESS',
      };
    } catch (error) {
      this.logger.error('Error occurred in GetBookAndMemoryUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new GetBookAndMemoryUseCase(
      request,
      response,
      MemoryBook,
      MemoryBookMapper
    );
    return useCase;
  }
};
