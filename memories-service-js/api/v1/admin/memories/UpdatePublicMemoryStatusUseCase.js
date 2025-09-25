const BaseUseCase = require('../../../BaseUseCase');
const { Memory } = require('../../../../models');
const Role = require('../../../../common/enumerations/Role');
const {
  decodeHashIDToSequenceID,
  encodeSequenceIDToHashID,
} = require('../../../../core/hashidUtils');
const TypesenseCollection = require('../../../../common/enumerations/TypesenseCollection');
const { deleteCachedData } = require('../../../../core/redisUtils');
const {
  updateIndex,
  mapMemoryResponseData,
} = require('../../../../core/typesenseUtils');

const { envData } = require('../../../../config/config');

const { CACHE_PREFIX, ENABLE_GLOBAL_SEARCH = 0 } = envData;

const redisKey = `${CACHE_PREFIX}-Memories`;
const redisKeyForRecentMemoryID = `${CACHE_PREFIX}-Recent-Memories`;
const redisKeyForTimelineMemoryID = `${CACHE_PREFIX}-Timeline-Memories`;
const redisKeyForMeAndSharedMemoryIDForRecent = `${CACHE_PREFIX}-Me-Shared-Recent-Memories`;
const redisKeyForMeAndSharedMemoryIDForTimeline = `${CACHE_PREFIX}-Me-Shared-Timeline-Memories`;
const redisKeyForOnlySharedMemoryIDForRecent = `${CACHE_PREFIX}-Only-Shared-Memories`;
const redisKeyForOnlySharedMemoryIDForTimeline = `${CACHE_PREFIX}-Only-Shared-Timeline-Memories`;
const redisKeyForPublicMemoryIDForRecent = `${CACHE_PREFIX}-Public-Memories`;
const redisKeyForMePublicMemoryIDForRecent = `${CACHE_PREFIX}-Me-Public-Memories`;
const redisKeyForMeFriendsPublicMemoryIDForRecent = `${CACHE_PREFIX}-Me-Friends-Public-Memories`;
const redisKeyForPublicFriendsMemoryIDForRecent = `${CACHE_PREFIX}-Public-Friends-Memories`;

module.exports = class UpdatePublicMemoryStatusUseCase extends BaseUseCase {
  constructor(request, response, memory) {
    super(request, response);
    this.memory = memory;
    this.logger = this.logger.getContext('', {
      file: 'UpdatePublicMemoryStatusUseCase.js',
    });
  }

  async updatedPublicMemoryStatus(status, memoryID) {
    let msgCode = 'NOT_FOUND';
    const key = memoryID;
    try {
      const isUpdate = await this.memory.update(
        { memory_approve: status, updated_at: new Date(), is_cached: false },
        {
          where: {
            id: memoryID,
          },
        }
      );
      if (isUpdate && isUpdate[0] === 1) {
        const memoryData = await this.memory.findByPk(+memoryID, {
          raw: true,
        });
        const authorID = memoryData.owner_id;
        msgCode = 'MEMORY_UPDATED';
        await Promise.all([
          deleteCachedData(`${redisKey}-${authorID}-${key}`),
          deleteCachedData(`${redisKeyForRecentMemoryID}-${authorID}`),
          deleteCachedData(`${redisKeyForTimelineMemoryID}-${authorID}`),
          deleteCachedData(
            `${redisKeyForMeAndSharedMemoryIDForRecent}-${authorID}`
          ),
          deleteCachedData(
            `${redisKeyForMeAndSharedMemoryIDForTimeline}-${authorID}`
          ),
          deleteCachedData(
            `${redisKeyForOnlySharedMemoryIDForRecent}-${authorID}`
          ),
          deleteCachedData(
            `${redisKeyForOnlySharedMemoryIDForTimeline}-${authorID}`
          ),
          deleteCachedData(`${redisKeyForPublicMemoryIDForRecent}-${authorID}`),
          deleteCachedData(
            `${redisKeyForMePublicMemoryIDForRecent}-${authorID}`
          ),
          deleteCachedData(
            `${redisKeyForMeFriendsPublicMemoryIDForRecent}-${authorID}`
          ),
          deleteCachedData(
            `${redisKeyForPublicFriendsMemoryIDForRecent}-${authorID}`
          ),
        ]);
        // Update memory Index  in typesense for search
        if (+ENABLE_GLOBAL_SEARCH) {
          const documentData = mapMemoryResponseData([memoryData]);
          await updateIndex({
            collectionName: TypesenseCollection.Memory,
            document: documentData[0],
            documentID: encodeSequenceIDToHashID(memoryID),
          });
        }
      }

      return msgCode;
    } catch (error) {
      this.logger.error('Error occurred in UpdatePublicMemoryStatusUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async execute() {
    const loggedInUser = this.request.user;
    const { headers, body } = this.request;
    const { approvalStatus } = body;
    const { memoryID } = this.request.params;
    const decodeMemoryID = decodeHashIDToSequenceID(memoryID); // Its output always in array format
    const [decodedMemoryID] = decodeMemoryID;

    await this.authorize(
      [Role.Superadmin, Role.Supervisor],
      loggedInUser,
      headers
    );

    try {
      const result = await this.updatedPublicMemoryStatus(
        +approvalStatus,
        +decodedMemoryID
      );
      return {
        data: {},
        msgCode: result,
      };
    } catch (error) {
      this.logger.error('Error occurred in UpdatePublicMemoryStatusUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new UpdatePublicMemoryStatusUseCase(
      request,
      response,
      Memory
    );
    return useCase;
  }
};
