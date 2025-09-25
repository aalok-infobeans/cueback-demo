const HttpError = require('standard-http-error');
const BaseUseCase = require('../../BaseUseCase');
const { Memory, MemoryIntoCollection } = require('../../../models');
const Role = require('../../../common/enumerations/Role');
const { mapMemoryDataList } = require('../../../core/memoryUtils');
const generalUtils = require('../../../core/generalUtils');
const { envData } = require('../../../config/config');

const { PAGE_SIZE_LIMIT } = envData;

module.exports = class GetMemoriesListUseCase extends BaseUseCase {
  constructor(request, response, memory, memoryIntoCollection) {
    super(request, response);
    this.memory = memory;
    this.memoryIntoCollection = memoryIntoCollection;
    this.logger = this.logger.getContext('', {
      file: 'GetMemoriesListUseCase.js',
    });
  }

  validate(pageSize) {
    if (+pageSize) {
      if (pageSize > PAGE_SIZE_LIMIT) {
        throw new HttpError(400, this.request.t('LIMIT_PAGESIZE'));
      }
    }
  }

  async getMemoryList(orderMemoryBy, limit, offset, predicate, listing) {
    try {
      const response = await this.memory.findAndCountAll({
        limit,
        offset,
        ...predicate,
        distinct: true,
        attributes: [
          'id',
          'subject',
          'status',
          'date',
          'published_at',
          'created_at',
          'updated_at',
        ],
        order: [[`${orderMemoryBy}`, listing]],
        raw: true,
      });
      response.rows = mapMemoryDataList(response);
      return response;
    } catch (error) {
      this.logger.error('Error occurred in getMemoryList ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    let usersData;
    const { pageIndex, pageSize, orderBy = 'createdDate' } = this.request.query;
    this.validate(pageSize);
    const { headers } = this.request;
    const loggedInUser = this.request.user;
    const userID = loggedInUser.sub;
    await this.authorize(
      [Role.Alumni, Role.Superadmin, Role.Supervisor],
      loggedInUser,
      headers
    );
    let listing = 'DESC';
    let orderMemoryBy = orderBy;
    if (orderBy === 'createdDate') {
      orderMemoryBy = 'created_at';
    }
    if (orderBy === 'title') {
      orderMemoryBy = 'subject';
      listing = 'ASC';
    }
    if (orderBy === 'recent') {
      orderMemoryBy = 'updated_at';
    }

    const predicate = {
      where: {
        owner_id: userID,
        is_deleted: false,
      },
    };

    try {
      const { limit, offset } = generalUtils.getPagination(pageIndex, pageSize);
      const resultData = await this.getMemoryList(
        orderMemoryBy,
        limit,
        offset,
        predicate,
        listing
      );
      usersData = generalUtils.getPagingData(resultData, pageIndex, limit);

      return {
        data: usersData.dataItems,
        page: usersData.page,
        msgCode: 'DATA_SUCCESS',
      };
    } catch (error) {
      this.logger.error('Error occurred in GetMemoriesListUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new GetMemoriesListUseCase(
      request,
      response,
      Memory,
      MemoryIntoCollection
    );
    return useCase;
  }
};
