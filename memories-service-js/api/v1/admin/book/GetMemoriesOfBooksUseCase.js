const HttpError = require('standard-http-error');
const BaseUseCase = require('../../../BaseUseCase');
const { Memory, MemoryBookMapper } = require('../../../../models');
const Role = require('../../../../common/enumerations/Role');
const { mapBookMemoryList } = require('../../../../core/bookUtils');
const generalUtils = require('../../../../core/generalUtils');
const { envData } = require('../../../../config/config');
const { decodeHashIDToSequenceID } = require('../../../../core/hashidUtils');

const { PAGE_SIZE_LIMIT } = envData;

module.exports = class GetMemoriesOfBooksUseCase extends BaseUseCase {
  constructor(request, response, memorybookmapper, memory) {
    super(request, response);
    this.memory = memory;
    this.memorybookmapper = memorybookmapper;
    this.logger = this.logger.getContext('', {
      file: 'GetMemoriesOfBooksUseCase.js',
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
      const response = await this.memorybookmapper.findAndCountAll({
        limit,
        offset,
        ...predicate,
        include: [
          {
            model: Memory,
            attributes: ['subject'],
          },
        ],
        distinct: true,
        attributes: ['memory_id'],
        order: [[`${orderMemoryBy}`, listing]],
        raw: true,
      });
      response.rows = mapBookMemoryList(response);
      return response;
    } catch (error) {
      this.logger.error('Error occurred in getMemoryList ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    let memoryList;
    const {
      pageIndex,
      pageSize,
      orderBy = 'recent',
      searchTerm,
    } = this.request.query;
    const { bookID } = this.request.params;
    const { headers } = this.request;
    const loggedInUser = this.request.user;

    await this.authorize(
      [Role.Superadmin, Role.Supervisor],
      loggedInUser,
      headers
    );
    this.validate(pageSize);
    const decodeBookID = decodeHashIDToSequenceID(bookID);
    const [decodedBookID] = decodeBookID;
    let listing = 'DESC';
    let orderMemoryBy = orderBy;

    const predicate = {
      where: {
        book_id: decodedBookID,
      },
    };

    // if (searchTerm) {
    //   predicate.where.name = { [Op.like]: `%${searchTerm}%` };
    // }

    if (orderBy === 'createdDate') {
      orderMemoryBy = 'created_at';
      listing = 'ASC';
    }
    if (orderBy === 'title') {
      orderMemoryBy = 'subject';
      listing = 'ASC';
    }
    if (orderBy === 'recent') {
      orderMemoryBy = 'updated_at';
    }

    try {
      const { limit, offset } = generalUtils.getPagination(pageIndex, pageSize);
      const resultData = await this.getMemoryList(
        orderMemoryBy,
        limit,
        offset,
        predicate,
        listing
      );
      memoryList = generalUtils.getPagingData(resultData, pageIndex, limit);

      return {
        data: memoryList.dataItems,
        page: memoryList.page,
        msgCode: 'DATA_SUCCESS',
      };
    } catch (error) {
      this.logger.error('Error occurred in GetMemoriesOfBooksUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new GetMemoriesOfBooksUseCase(
      request,
      response,
      MemoryBookMapper,
      Memory
    );
    return useCase;
  }
};
