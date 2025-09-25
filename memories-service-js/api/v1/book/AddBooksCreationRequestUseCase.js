const db = require('../../../models');
const BaseUseCase = require('../../BaseUseCase');
const { MemoryBook, MemoryBookMapper, Memory } = require('../../../models');
const Role = require('../../../common/enumerations/Role');
const {
  mapBookCreationData,
  mapHashValuesToMemoryIds,
  createBookMemoryObject,
  mapBookResponseData,
} = require('../../../core/bookUtils');
const AppType = require('../../../common/enumerations/AppType');
const Platform = require('../../../common/enumerations/PlatformType');
const { envData } = require('../../../config/config');
const { callMemoryService } = require('../../../core/serviceCallUtils');

const { INTERNAL_CALL_USERNAME, INTERNAL_CALL_PASSWORD } = envData;

const headersObj = {
  username: INTERNAL_CALL_USERNAME,
  password: INTERNAL_CALL_PASSWORD,
  apptype: AppType.MicroService,
  platform: Platform.Other,
};

module.exports = class AddBooksCreationRequestUseCase extends BaseUseCase {
  constructor(
    request,
    response,
    memorybook,
    memorybookmapper,
    memory,
    emailService
  ) {
    super(request, response);
    this.memorybook = memorybook;
    this.memorybookmapper = memorybookmapper;
    this.memory = memory;
    this.emailService = emailService;
    this.logger = this.logger.getContext('', {
      file: 'AddBooksCreationRequestUseCase.js',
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

  async createBook(mappedData, t) {
    try {
      const mapDataResult = await this.memorybook.create(mappedData, {
        transaction: t,
      });
      return mapDataResult;
    } catch (error) {
      this.logger.error('Error occurred in createBook ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async addMemoryToBook(memoryID, bookID, t) {
    const mappedData = createBookMemoryObject(memoryID, bookID);
    try {
      await this.memorybookmapper.bulkCreate(mappedData, {
        transaction: t,
      });
    } catch (error) {
      this.logger.error('Error occurred in addMemoryToBook ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    let decodedMemoryID = [];
    const { body, headers } = this.request;
    const mappedData = mapBookCreationData(body);
    const { memoryID } = body;
    const loggedInUser = this.request.user;
    if (memoryID && memoryID.length) {
      decodedMemoryID = mapHashValuesToMemoryIds(memoryID);
    }

    const userDetails = await this.authorize(
      [Role.Alumni, Role.Superadmin, Role.Supervisor],
      loggedInUser,
      headers
    );

    const userRole = userDetails.data[0];
    const userID =
      body.ownerID && userRole.roleID === 2 ? body.ownerID : loggedInUser.sub;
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

      const result = await db.sequelize.transaction(async (t) => {
        const bookData = await this.createBook(mappedData, t);
        const book = mapBookResponseData(bookData);
        if (decodedMemoryID && decodedMemoryID.length && bookData.id) {
          await this.addMemoryToBook(decodedMemoryID, bookData.id, t);
        }
        return { data: book, msgCode: 'BOOK_CREATION_REQUEST_ADDED' };
      });

      try {
        headersObj.userid = userID;
        await callMemoryService({
          endPoint: `/v1/admin/book/download/${result.data.bookID}`,
          headers: headersObj,
          methodName: 'GET',
        });
      } catch (error) {
        this.logger.error('Error occurred in callMemoryService ::');
        this.logger.error(error.stack);
        throw error;
      }

      return { data: result.data, msgCode: result.msgCode };
    } catch (error) {
      this.logger.error('Error occurred in AddBooksCreationRequestUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new AddBooksCreationRequestUseCase(
      request,
      response,
      MemoryBook,
      MemoryBookMapper,
      Memory
    );
    return useCase;
  }
};
