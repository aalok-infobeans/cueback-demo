const HttpError = require('standard-http-error');
const { Op } = require('sequelize');
const { decodeHashIDToSequenceID } = require('../../../core/hashidUtils');
const BaseUseCase = require('../../BaseUseCase');
const {
  Memory,
  MemoryShare,
  MemoryWhoElseWasThere,
  MemoryCollaborator,
  MemoryIntoCollection,
  MemoryTag,
  Collection,
} = require('../../../models');
const Role = require('../../../common/enumerations/Role');
const MemoryStatusType = require('../../../common/enumerations/MemoryStatusType');
const { envData } = require('../../../config/config');
// const { getRecentMemory } = require('../../../query/rawQuery');
const MemoryViewType = require('../../../common/enumerations/MemoryViewType');
const OrderBy = require('../../../common/enumerations/OrderBy');
const WhoCanSeeMemory = require('../../../common/enumerations/WhoCanSeeMemory');
const FilterType = require('../../../common/enumerations/FilterType');
const AppType = require('../../../common/enumerations/AppType');
const {
  getRecentMemory,
  getRecentCachedMemoryList,
  findAll,
  getAllFriends,
  updateMemoryViewCount,
} = require('../../../core/memoryResource');
const { getTimelineMemory } = require('../../../core/timelineMemoryResource');

const { PAGE_SIZE_LIMIT } = envData;

module.exports = class GetMemoriesUseCase extends BaseUseCase {
  constructor(request, response, memory) {
    super(request, response);
    this.memory = memory;
    this.logger = this.logger.getContext('', {
      file: 'GetMemoriesUseCase.js',
    });
  }

  validate(decodeMemoryID, authorID) {
    const { memoryID } = this.request.params;
    const { status, userId, pageSize, visibility, orderBy, filterBy } =
      this.request.query;

    if (status) {
      if (!MemoryStatusType.getList().includes(+status)) {
        throw new HttpError(400, this.request.t('INVALID_MEMORY_STATUS'));
      }
    }
    if (userId && userId !== authorID) {
      throw new HttpError(400, this.request.t('UNAUTHORIZED'));
    }
    if (memoryID && !decodeMemoryID.length) {
      throw new HttpError(400, this.request.t('INVALID_MEMORY_ID'));
    }
    if (pageSize) {
      if (+pageSize > PAGE_SIZE_LIMIT) {
        throw new HttpError(400, this.request.t('LIMIT_PAGESIZE'));
      }
    }
    if (visibility && !MemoryViewType.getList().includes(visibility)) {
      throw new HttpError(400, this.request.t('MEMORY_VIEW_TYPE'));
    }
    if (orderBy && !OrderBy.getList().includes(orderBy)) {
      throw new HttpError(400, this.request.t('ORDER_BY'));
    }
    if (filterBy && !FilterType.getList().includes(filterBy)) {
      throw new HttpError(400, this.request.t('ALLOWED_FILTER_BY'));
    }
  }

  async execute() {
    try {
      const { memoryID } = this.request.params;
      const decodeMemoryID = decodeHashIDToSequenceID(memoryID); // Its output always in array format
      const [decodedMemoryID] = decodeMemoryID;
      const { headers } = this.request;
      const {
        userId,
        orderBy = 'createdDate',
        pageIndex = 0,
        pageSize,
        searchTerm,
        status,
        filterBy,
      } = this.request.query;

      let authorID;
      if (headers.apptype != AppType.MicroService) {
        const loggedInUser = this.request.user;
        authorID = loggedInUser.sub;
        await this.authorize(
          [Role.Alumni, Role.Superadmin, Role.Supervisor],
          loggedInUser,
          headers
        );
      } else {
        // For the internal service call, userid should pass in the request headers
        authorID = headers.userid;
      }

      this.validate(decodeMemoryID, authorID);

      const userID = userId || authorID;
      const predicate = {
        where: {
          is_deleted: false,
          owner_id: userID,
        },
      };
      if (status) {
        predicate.where.status = status;
      }

      if (searchTerm) {
        predicate.where.subject = { [Op.like]: `%${searchTerm}%` };
      }
      let orderMemoryBy = orderBy;
      if (orderBy === OrderBy.CreatedDate) {
        orderMemoryBy = 'created_at';
      }
      if (orderBy === OrderBy.OccurredDate) {
        orderMemoryBy = 'date';
      }
      if (orderBy === OrderBy.Title) {
        orderMemoryBy = 'subject';
      }
      if (orderBy === OrderBy.Recent) {
        orderMemoryBy = 'updated_at';
      }
      if (orderBy === OrderBy.UpdatedDate) {
        orderMemoryBy = 'updated_at';
      }
      const include = [
        {
          model: MemoryShare,
          attributes: ['user_id'],
        },
        {
          model: MemoryWhoElseWasThere,
          attributes: ['user_id'],
          separate: true,
        },
        {
          model: MemoryCollaborator,
          attributes: ['user_id', 'color', 'authorid'],
          where: { join_status: true },
          required: false,
        },
        {
          model: MemoryIntoCollection,
          attributes: ['collection_id', 'memory_id'],
          include: Collection,
          where: { is_deleted: false },
          required: false,
          separate: true,
        },
        {
          model: MemoryTag,
          attributes: ['tag'],
          separate: true,
        },
      ];
      // Get memory detail private and shared with user for expanded view
      if (memoryID) {
        let friends = [];
        const friendList = await getAllFriends(userID);
        if (friendList && friendList.length) {
          friends = friendList.map((friend) => friend.userID);
        }
        predicate.where = {
          is_deleted: false,
          id: +decodedMemoryID,
          [Op.or]: [
            { '$Memory.owner_id$': userID },
            {
              [Op.and]: [
                { '$Memory.whocansee$': WhoCanSeeMemory.Public },
                { '$Memory.memory_approve$': true },
              ],
            },
            { '$MemoryShares.user_id$': userID },
            {
              '$MemoryCollaborators.memory_id$': decodedMemoryID,
            },
            {
              [Op.and]: [
                { '$Memory.whocansee$': WhoCanSeeMemory.Public },
                { '$Memory.owner_id$': friends },
              ],
            },
          ],
        };

        // this if condition executes for expanded memory view
        // we need to update memory view count here
        updateMemoryViewCount(decodedMemoryID, userID).catch((error) => {
          this.logger.error('Failed to update memory view count');
          this.logger.error(error.message);
        });
      }
      // Based on ticket number CUE-486 making orderBy filter key is as decision taking key as well
      // If orderBy = updatedDate, return recent memory with paginated data
      if (orderBy === OrderBy.UpdatedDate) {
        let memoryWithPagination = [];
        if (filterBy) {
          // the getRecentMemory function only returns the memoryIds.
          // The actual memory data is fetched from the cache using the memoryIds
          // if not found in cache, then it fetches from the database
          memoryWithPagination = await getRecentMemory(
            userID,
            pageIndex,
            pageSize,
            orderMemoryBy,
            filterBy
          );
        } else {
          // if no filter apply return no memory found for 2.2
          return {
            data: [],
            msgCode: 'DATA_SUCCESS',
          };
        }

        const memoryIds = memoryWithPagination.dataItems.map((item) => {
          return item.id || item;
        });
        const cacheData = await getRecentCachedMemoryList({
          memoryIds,
          orderMemoryBy,
          pageIndex,
          pageSize,
          include,
          headers,
          authorID,
        });
        if (cacheData) {
          return {
            data: cacheData.memoryList,
            page: memoryWithPagination.page,
            msgCode: cacheData.msgCode,
          };
        }
      }
      // If orderBy = occurredDate, return all memorries without paginated data order by occured date
      if (orderBy === OrderBy.OccurredDate) {
        // if no filter apply retur no memory found for 2.2
        if (!filterBy || filterBy === '') {
          return {
            data: [],
            msgCode: 'DATA_SUCCESS',
          };
        }
        const memoryData = await getTimelineMemory({
          orderMemoryBy,
          include,
          headers,
          authorID,
          filterBy,
        });

        if (memoryData) {
          return {
            data: memoryData.memoryList,
            msgCode: memoryData.msgCode,
          };
        }
      }
      const result = await findAll({
        predicate,
        orderMemoryBy,
        pageIndex,
        pageSize,
        include,
        headers,
        authorID,
        memoryID: decodedMemoryID,
      });
      return {
        data: result.memoryList,
        page: (result.memories && result.memories.page) || {},
        msgCode: result.msgCode,
      };
    } catch (error) {
      this.logger.error('Error occurred in GetMemoriesUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new GetMemoriesUseCase(request, response, Memory);
    return useCase;
  }
};
