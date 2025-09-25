/* eslint-disable no-await-in-loop */
const HttpError = require('standard-http-error');
const sequelize = require('sequelize');
const BaseUseCase = require('../../../BaseUseCase');
const { MemoryBook, MemoryBookMapper } = require('../../../../models');
const Role = require('../../../../common/enumerations/Role');
const {
  mapBookCreationRequestsForAdmin,
} = require('../../../../core/bookUtils');
const generalUtils = require('../../../../core/generalUtils');
const { envData } = require('../../../../config/config');
const { getCachedData } = require('../../../../core/redisUtils');
const AppType = require('../../../../common/enumerations/AppType');
const Platform = require('../../../../common/enumerations/PlatformType');
const { callUserService } = require('../../../../core/serviceCallUtils');

const {
  PAGE_SIZE_LIMIT,
  CACHE_PREFIX,
  INTERNAL_CALL_USERNAME,
  INTERNAL_CALL_PASSWORD,
} = envData;
const redisKeyForUser = `${CACHE_PREFIX}-Users`;

const headersObj = {
  username: INTERNAL_CALL_USERNAME,
  password: INTERNAL_CALL_PASSWORD,
  apptype: AppType.MicroService,
  platform: Platform.Other,
};

const getUserEndPoint = '/v1/users/userbyid/';

module.exports = class GetBooksCreationRequestUseCase extends BaseUseCase {
  constructor(request, response, memorybook, memorybookmapper) {
    super(request, response);
    this.memorybook = memorybook;
    this.memorybookmapper = memorybookmapper;
    this.logger = this.logger.getContext('', {
      file: 'GetBooksCreationRequestUseCase.js',
    });
  }

  validate() {
    const { pageSize } = this.request.query;
    if (pageSize) {
      if (+pageSize > PAGE_SIZE_LIMIT) {
        throw new HttpError(400, this.request.t('LIMIT_PAGESIZE'));
      }
    }
  }

  filterUserObjectData(usersData) {
    const filterData = usersData.map((item) => ({
      name: item.name,
      userID: item.userID,
    }));
    return filterData;
  }

  async getUserObject(userID, headers) {
    // get author user object from cache
    const authorObject = await getCachedData(`${redisKeyForUser}-${userID}`);
    if (authorObject && authorObject.data.length) {
      const filterAuthorObj = this.filterUserObjectData(authorObject.data);
      return filterAuthorObj;
    }
    const userObject = await callUserService({
      endPoint: `${getUserEndPoint}${userID}`,
      headers,
    });
    const filterAuthorObj = this.filterUserObjectData(userObject.data);
    return filterAuthorObj;
  }

  async getMemoryCount(bookID) {
    try {
      const result = await this.memorybookmapper.findAll({
        where: { book_id: bookID },
        attributes: [
          [sequelize.fn('COUNT', sequelize.col('book_id')), 'count'],
        ],
        group: ['book_id'], // Group by book id
        raw: true,
      });
      const memoryCount = result && result.length ? result[0].count : 0;
      return memoryCount;
    } catch (error) {
      this.logger.error('Error occurred in getMemoryCount ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async formatData(books, userID) {
    const booksList = books;
    headersObj.userid = userID;
    const headers = headersObj;
    try {
      for (let i = 0; i < booksList.length; i += 1) {
        const user = await this.getUserObject(booksList[i].user_id, headers);
        const memoryCount = await this.getMemoryCount(booksList[i].id);
        [booksList[i].user] = user;
        booksList[i].memoryCount = memoryCount;
      }
      return booksList;
    } catch (error) {
      this.logger.error('Error occurred in formatData ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    const { pageIndex, pageSize } = this.request.query;
    this.validate(pageSize);
    const loggedInUser = this.request.user;
    const { headers } = this.request;

    await this.authorize(
      [Role.Superadmin, Role.Supervisor],
      loggedInUser,
      headers
    );
    const userID = loggedInUser.sub;

    try {
      const { limit, offset } = generalUtils.getPagination(pageIndex, pageSize);
      const response = await this.memorybook.findAndCountAll({
        limit,
        offset,
        order: [['updated_at', 'DESC']],
        raw: true,
      });
      const books = generalUtils.getPagingData(response, pageIndex, limit);
      const bookData = await this.formatData(books.dataItems, userID);
      const mappedData = mapBookCreationRequestsForAdmin(bookData);

      return {
        data: mappedData,
        page: books.page,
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
