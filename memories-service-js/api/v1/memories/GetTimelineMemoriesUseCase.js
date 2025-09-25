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
const AppType = require('../../../common/enumerations/AppType');
const Role = require('../../../common/enumerations/Role');
const {
  getFormattedTimelineMemory,
} = require('../../../core/formattedMemoryResource');

module.exports = class GetTimelineMemoriesUseCase extends BaseUseCase {
  constructor(request, response) {
    super(request, response);
    this.logger = this.logger.getContext('', {
      file: 'GetTimelineMemoriesUseCase.js',
    });
  }

  async execute() {
    const { filterBy = 'me', interval } = this.request.query;
    const orderMemoryBy = 'date';
    const { headers } = this.request;

    let authorID;
    const loggedInUser = this.request.user;
    if (headers.apptype != AppType.MicroService) {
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
    const memoryData = await getFormattedTimelineMemory({
      orderMemoryBy,
      include,
      headers,
      authorID,
      filterBy,
      loggedInUser,
      interval,
    });
    if (memoryData) {
      return {
        data: memoryData,
        msgCode: 'DATA_SUCCESS',
      };
    }
    return {
      data: [],
      msgCode: 'NO_MEMORY_FOUND',
    };
  }

  static create(request, response) {
    const useCase = new GetTimelineMemoriesUseCase(request, response);
    return useCase;
  }
};
