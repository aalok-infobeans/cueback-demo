const BaseUseCase = require('../../BaseUseCase');
const { MemoryBook, MemoryBookMapper, Memory } = require('../../../models');
const Role = require('../../../common/enumerations/Role');
const {
  mapBookCreationData,
  mapHashValuesToMemoryIds,
  createBookMemoryObject,
} = require('../../../core/bookUtils');

const AppType = require('../../../common/enumerations/AppType');
const Platform = require('../../../common/enumerations/PlatformType');
const { envData } = require('../../../config/config');
const { decodeHashIDToSequenceID } = require('../../../core/hashidUtils');
const { callMemoryService } = require('../../../core/serviceCallUtils');

const { INTERNAL_CALL_USERNAME, INTERNAL_CALL_PASSWORD } = envData;

const headersObj = {
  username: INTERNAL_CALL_USERNAME,
  password: INTERNAL_CALL_PASSWORD,
  apptype: AppType.MicroService,
  platform: Platform.Other,
};

module.exports = class UpdateBooksCreationRequestUseCase extends BaseUseCase {
  constructor(request, response, memorybook, memorybookmapper, memory) {
    super(request, response);
    this.memorybook = memorybook;
    this.memorybookmapper = memorybookmapper;
    this.memory = memory;
    this.logger = this.logger.getContext('', {
      file: 'UpdateBooksCreationRequestUseCase.js',
    });
  }

  async findMemoriesByUserID(decodedMemoryID, userID) {
    try {
      const memoryList = await this.memory.findAll({
        where: { owner_id: userID, id: decodedMemoryID },
        attributes: ['id'],
        raw: true,
      });
      return memoryList;
    } catch (error) {
      this.logger.error(
        'Error occurred while fetching findMemoriesByUserID ::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  async updateMemoryToBook(memoryID, bookID) {
    const mappedData = createBookMemoryObject(memoryID, bookID);
    try {
      await this.memorybookmapper.destroy({
        where: { book_id: +bookID },
      });
      await this.memorybookmapper.bulkCreate(mappedData);
    } catch (error) {
      this.logger.error('Error occurred in updateMemoryToBook ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    let decodedMemoryID = [];
    const { body, headers } = this.request;
    const mappedData = mapBookCreationData(body);
    const { memoryID } = body;
    const { bookID } = this.request.params;
    const decodeBookID = decodeHashIDToSequenceID(bookID);
    const [decodedBookID] = decodeBookID;
    const loggedInUser = this.request.user;
    if (memoryID && memoryID.length) {
      decodedMemoryID = mapHashValuesToMemoryIds(memoryID);
    }

    await this.authorize(
      [Role.Alumni, Role.Superadmin, Role.Supervisor],
      loggedInUser,
      headers
    );
    const userID = loggedInUser.sub;
    mappedData.user_id = userID;
    try {
      if (decodedMemoryID && decodedMemoryID.length) {
        const memoryList = await this.findMemoriesByUserID(
          decodedMemoryID,
          userID
        );

        if (decodedMemoryID.length !== memoryList.length)
          return { data: {}, msgCode: 'ONE_OF_MEMORY_NOT_FOUND' };
      }

      await this.updateMemoryToBook(decodedMemoryID, decodedBookID);
      try {
        headersObj.userid = userID;
        await callMemoryService({
          endPoint: `/v1/admin/book/download/${bookID}`,
          headers: headersObj,
          methodName: 'GET',
        });
      } catch (error) {
        this.logger.error('Error occurred in callMemoryService ::');
        this.logger.error(error.stack);
        throw error;
      }
      return { data: {}, msgCode: 'BOOK_UPDATED_SUCCESSFULLY' };
    } catch (error) {
      this.logger.error(
        'Error occurred in UpdateBooksCreationRequestUseCase ::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new UpdateBooksCreationRequestUseCase(
      request,
      response,
      MemoryBook,
      MemoryBookMapper,
      Memory
    );
    return useCase;
  }
};
