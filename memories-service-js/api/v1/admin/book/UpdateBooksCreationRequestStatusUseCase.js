const BaseUseCase = require('../../../BaseUseCase');
const { MemoryBook } = require('../../../../models');
const Role = require('../../../../common/enumerations/Role');
const { decodeHashIDToSequenceID } = require('../../../../core/hashidUtils');

module.exports = class UpdateBooksCreationRequestStatusUseCase extends (
  BaseUseCase
) {
  constructor(request, response, memorybook) {
    super(request, response);
    this.memorybook = memorybook;
    this.logger = this.logger.getContext('', {
      file: 'UpdateBooksCreationRequestStatusUseCase.js',
    });
  }

  async execute() {
    const { body, headers } = this.request;
    const { bookStatus } = body;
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
      await this.memorybook.update(
        { book_status: +bookStatus },
        { where: { id: +decodedBookID } }
      );
      return { data: {}, msgCode: 'BOOK_UPDATED_SUCCESSFULLY' };
    } catch (error) {
      this.logger.error(
        'Error occurred in UpdateBooksCreationRequestStatusUseCase ::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new UpdateBooksCreationRequestStatusUseCase(
      request,
      response,
      MemoryBook
    );
    return useCase;
  }
};
