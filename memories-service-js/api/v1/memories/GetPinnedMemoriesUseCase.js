/* eslint-disable no-await-in-loop */
/* eslint-disable no-restricted-syntax */
const sequelize = require('sequelize');
const { Op } = require('sequelize');
const BaseUseCase = require('../../BaseUseCase');
const AppType = require('../../../common/enumerations/AppType');
const Platform = require('../../../common/enumerations/PlatformType');
const { envData } = require('../../../config/config');
const {
  Memory,
  MemoryShare,
  MemoryWhoElseWasThere,
  MemoryCollaborator,
  MemoryIntoCollection,
  Collection,
  MemoryTag,
} = require('../../../models');
const { findAll } = require('../../../core/memoryResource');
const { addPreviewImageToMemories } = require('../../../core/memoryUtils');
const MemoryStatusType = require('../../../common/enumerations/MemoryStatusType');
const WhoCanSeeMemory = require('../../../common/enumerations/WhoCanSeeMemory');
const Role = require('../../../common/enumerations/Role');

const { INTERNAL_CALL_USERNAME, INTERNAL_CALL_PASSWORD } = envData;

const headersObj = {
  username: INTERNAL_CALL_USERNAME,
  password: INTERNAL_CALL_PASSWORD,
  apptype: AppType.MicroService,
  platform: Platform.Other,
};

// NOT IN USE ON THE APP
// LEAVING THIS ENDPOINT FOR POTENTIAL FUTURE USE
module.exports = class GetPinnedMemoriesUseCase extends BaseUseCase {
  constructor(request, response, memory) {
    super(request, response);
    this.memory = memory;
  }

  // get memory ids for
  // all public memories (whocansee = 4)
  // which are pinned (is_pinned_memory = 1)
  // and today's date within pinned_display_start_date and pinned_display_end_date
  // if the pinned_display_end_date is null match the current date with pinned_display_start_date
  async getAllPublicPinnedMemories() {
    const today = new Date();
    const todayMonthDay = `${(today.getMonth() + 1)
      .toString()
      .padStart(2, '0')}-${today.getDate().toString().padStart(2, '0')}`; // Format MM-DD for today's month and day and add extra 0 in front if date or month is one digit.

    const memories = await this.memory.findAll({
      attributes: ['id', 'owner_id'], // Fetch only the ID and owner ids of the memories
      where: {
        whocansee: WhoCanSeeMemory.Public,
        status: MemoryStatusType.Publish,
        is_pinned_memory: 1,
        [Op.or]: [
          {
            [Op.and]: [
              sequelize.where(
                sequelize.fn(
                  'DATE_FORMAT',
                  sequelize.col('pinned_display_start_date'),
                  '%m-%d'
                ),
                todayMonthDay
              ),
              {
                pinned_display_end_date: null,
              },
            ],
          },
          {
            [Op.and]: [
              sequelize.where(
                sequelize.fn(
                  'DATE_FORMAT',
                  sequelize.col('pinned_display_start_date'),
                  '%m-%d'
                ),
                {
                  [Op.lte]: todayMonthDay,
                }
              ),
              sequelize.where(
                sequelize.fn(
                  'DATE_FORMAT',
                  sequelize.col('pinned_display_end_date'),
                  '%m-%d'
                ),
                {
                  [Op.gte]: todayMonthDay,
                }
              ),
            ],
          },
        ],
      },
    });
    return memories;
  }

  async execute() {
    try {
      const { headers } = this.request;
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
      const pinnedMemories = await this.getAllPublicPinnedMemories();
      const pinnedMemoriesList = [];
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
      for (const memory of pinnedMemories) {
        const result = await findAll({
          predicate: { where: { id: memory.id } },
          orderMemoryBy: 'updated_at',
          pageIndex: 0,
          pageSize: 0,
          include,
          headers: headersObj,
          authorID,
          memoryID: memory.id,
        });
        pinnedMemoriesList.push(result.memoryList[0]);
      }
      let msgCode = 'NO_DATA_FOUND';
      if (pinnedMemoriesList.length > 0) {
        msgCode = 'DATA_SUCCESS';
      }
      return {
        data: pinnedMemoriesList,
        msgCode,
      };
    } catch (err) {
      this.logger.error(`Error occurred in GetPinnedMemoriesUseCase :: `);
      this.logger.error(err.message);
      this.logger.error(err.stack);
      throw err;
    }
  }

  static create(request, response) {
    const useCase = new GetPinnedMemoriesUseCase(request, response, Memory);
    return useCase;
  }
};
