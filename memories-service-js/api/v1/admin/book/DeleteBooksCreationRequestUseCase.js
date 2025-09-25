const BaseUseCase = require('../../../BaseUseCase');
const { MemoryBook, MemoryBookMapper } = require('../../../../models');
const Role = require('../../../../common/enumerations/Role');
const { decodeHashIDToSequenceID } = require('../../../../core/hashidUtils');

module.exports = class DeleteBooksCreationRequestUseCase extends BaseUseCase {
  constructor(request, response, memorybook, memorybookmapper) {
    super(request, response);
    this.memorybook = memorybook;
    this.memorybookmapper = memorybookmapper;
    this.logger = this.logger.getContext('', {
      file: 'DeleteBooksCreationRequestUseCase.js',
    });
  }

  async execute() {
    const { headers } = this.request;
    const { bookID } = this.request.params;
    const decodeBookID = decodeHashIDToSequenceID(bookID);
    const [decodedBookID] = decodeBookID;
    const loggedInUser = this.request.user;

    await this.authorize(
      [Role.Superadmin, Role.Supervisor],
      loggedInUser,
      headers
    );
    try {
      await this.memorybookmapper.destroy({
        where: { book_id: +decodedBookID },
      });
      await this.memorybook.destroy({ where: { id: +decodedBookID } });
      return { data: {}, msgCode: 'BOOK_DELETED_SUCCESSFULLY' };
    } catch (error) {
      this.logger.error(
        'Error occurred in DeleteBooksCreationRequestUseCase ::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new DeleteBooksCreationRequestUseCase(
      request,
      response,
      MemoryBook,
      MemoryBookMapper
    );
    return useCase;
  }
};
