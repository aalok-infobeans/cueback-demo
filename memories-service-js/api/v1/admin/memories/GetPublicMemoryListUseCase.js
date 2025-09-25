const { Op } = require('sequelize');
const HttpError = require('standard-http-error');
const BaseUseCase = require('../../../BaseUseCase');
const { Memory } = require('../../../../models');
const Role = require('../../../../common/enumerations/Role');
const WhoCanSeeMemory = require('../../../../common/enumerations/WhoCanSeeMemory');
const MemoryStatusType = require('../../../../common/enumerations/MemoryStatusType');
const { mapGetMemoryResponseData } = require('../../../../core/memoryUtils');
const generalUtils = require('../../../../core/generalUtils');
const { envData } = require('../../../../config/config');
const { callUserService } = require('../../../../core/serviceCallUtils');
const AppType = require('../../../../common/enumerations/AppType');
const Platform = require('../../../../common/enumerations/PlatformType');

const { INTERNAL_CALL_USERNAME, INTERNAL_CALL_PASSWORD } = envData;

const headersObj = {
  username: INTERNAL_CALL_USERNAME,
  password: INTERNAL_CALL_PASSWORD,
  apptype: AppType.MicroService,
  platform: Platform.Other,
};

const { PAGE_SIZE_LIMIT } = envData;
const getUserEndPoint = '/v1/users/userbyid/';

module.exports = class GetPublicMemoryListUseCase extends BaseUseCase {
  constructor(request, response, memory) {
    super(request, response);
    this.memory = memory;
    this.logger = this.logger.getContext('', {
      file: 'GetPublicMemoryListUseCase.js',
    });
  }

  validate(pageSize) {
    if (pageSize) {
      if (+pageSize > PAGE_SIZE_LIMIT) {
        throw new HttpError(400, this.request.t('LIMIT_PAGESIZE'));
      }
    }
  }

  async getAllPublicMemories(
    limit,
    offset,
    approvalStatus,
    orderBy,
    sortOrder,
    pinned
  ) {
    const whereConditions = {
      whocansee: WhoCanSeeMemory.Public,
      status: MemoryStatusType.Publish,
      memory_approve: { [Op.in]: approvalStatus },
    };
    if (pinned == 'true') {
      whereConditions.is_pinned_memory = 1;
    }
    if (pinned == 'false') {
      whereConditions.is_pinned_memory = 0;
    }
    try {
      const memoryList = await this.memory.findAndCountAll({
        where: whereConditions,
        limit,
        offset,
        attributes: [
          'id',
          'subject',
          'description',
          'owner_id',
          'status',
          'whocansee',
          'memory_approve',
          'date',
          'created_at',
          'updated_at',
          'published_at',
          'pinned_display_start_date',
        ],
        order: [[orderBy, sortOrder]],
        distinct: true,
      });

      return memoryList;
    } catch (error) {
      this.logger.error(
        'Error occurred in findAll GetPublicMemoryListUseCase ::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  async getUsers(userIds) {
    if (userIds.length === 0) {
      return null;
    }
    let userResponse = await callUserService({
      endPoint: `${getUserEndPoint}${userIds.join(',')}`,
      headers: headersObj,
    });
    userResponse = userResponse.data;
    const userResponseMap = new Map();
    userResponse.forEach((user) => {
      userResponseMap.set(user.userID, user);
    });

    return userResponseMap;
  }

  async execute() {
    const memoriesPagingData = {};
    let mappedDataObject = [];
    const { pageIndex, pageSize, approvalStatus, orderBy, sort, pinned } =
      this.request.query;
    this.validate(pageSize);
    const { limit, offset } = generalUtils.getPagination(pageIndex, pageSize);
    const loggedInUser = this.request.user;
    const { headers } = this.request;

    await this.authorize(
      [Role.Superadmin, Role.Supervisor],
      loggedInUser,
      headers
    );

    try {
      const orderColumns = {
        published: 'published_at',
        author: 'owner_id',
        title: 'subject',
        pinned: 'pinned_display_start_date',
      };

      const orderField = orderColumns[orderBy] || orderColumns.published;
      const sortOrder = sort || 'DESC';
      const approvalFilter = approvalStatus
        ? JSON.parse(approvalStatus).map(Number)
        : [1, 2, 3];
      const pinnedFilter = pinned || null;

      const memories = await this.getAllPublicMemories(
        limit,
        offset,
        approvalFilter,
        orderField,
        sortOrder,
        pinnedFilter
      );

      memoriesPagingData.count = memories.count;
      memoriesPagingData.rows = memories.rows;
      const pagingResult = generalUtils.getPagingData(
        memoriesPagingData,
        pageIndex,
        limit
      );
      const allMemories = pagingResult.dataItems;

      const userIDs = new Set();
      allMemories.forEach((memory) => {
        userIDs.add(memory.owner_id);
      });

      // call user service to get user details
      const usersResponseMap = await this.getUsers(Array.from(userIDs));

      // fill the memories with user
      for (let i = 0; i < allMemories.length; i += 1) {
        const memory = allMemories[i];
        const user = usersResponseMap.get(memory.owner_id);
        if (user) {
          memory.owner_id = `${user.name.first} ${user.name.last}`;
        }
      }

      if (allMemories && allMemories.length) {
        mappedDataObject = mapGetMemoryResponseData(allMemories);
      }

      return {
        data: mappedDataObject,
        msgCode: 'DATA_SUCCESS',
        page: pagingResult.page,
        count: pagingResult.page.totalItems,
      };
    } catch (error) {
      this.logger.error('Error occurred in GetPublicMemoryListUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new GetPublicMemoryListUseCase(request, response, Memory);
    return useCase;
  }
};
