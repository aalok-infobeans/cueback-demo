const HttpError = require('standard-http-error');
const { Op } = require('sequelize');
const BaseUseCase = require('../../BaseUseCase');
const {
  Memory,
  Collection,
  MemoryIntoCollection,
  MemoryCollaborator,
} = require('../../../models');
const Role = require('../../../common/enumerations/Role');
const SystemCollections = require('../../../common/enumerations/SystemCollections');
const MemoryStatusType = require('../../../common/enumerations/MemoryStatusType');
const SystemCollectionType = require('../../../common/enumerations/SystemCollections');
const {
  mapCollectionMemoriesResData,
} = require('../../../core/collectionUtils');
const generalUtils = require('../../../core/generalUtils');
const { envData } = require('../../../config/config');

const { PAGE_SIZE_LIMIT } = envData;
const { decodeHashIDToSequenceID } = require('../../../core/hashidUtils');

module.exports = class GetCollectionMemoriesUseCase extends BaseUseCase {
  constructor(
    request,
    response,
    memory,
    collection,
    memoryIntoCollection,
    memoryCollaborator
  ) {
    super(request, response);
    this.memoryIntoCollection = memoryIntoCollection;
    this.collection = collection;
    this.memory = memory;
    this.memoryCollaborator = memoryCollaborator;
    this.logger = this.logger.getContext('', {
      file: 'GetCollectionMemoriesUseCase.js',
    });
  }

  validate(decodedCollectionID) {
    const { pageSize } = this.request.query;
    if (pageSize) {
      if (+pageSize > PAGE_SIZE_LIMIT) {
        throw new HttpError(400, this.request.t('LIMIT_PAGESIZE'));
      }
    }
    if (!+decodedCollectionID || typeof decodedCollectionID !== 'number') {
      throw new HttpError(400, this.request.t('COLLECTION_ID_REQUIRED'));
    }
  }

  async getRecentlyDeletedCollectionID() {
    try {
      // Need DB call to get sequential ID of recently deleted collection as it will different in other environment
      const recentlyDeletedCollection = await this.collection.findOne({
        where: {
          name: SystemCollectionType.RecentlyDeletedStr,
          is_system: true,
          is_pinned: true,
          is_deleted: false,
        },
        atrributes: ['id', 'name'],
        raw: true,
      });
      return recentlyDeletedCollection;
    } catch (error) {
      this.logger.error('Error occurred in getRecentlyDeletedCollectionID ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async checkIsCelebrationCollection(collectionIds) {
    try {
      const collectionData = await this.collection.findAll({
        where: { id: collectionIds, is_celebration_of_life: true },
        attributes: ['id', 'is_celebration_of_life', 'user_id'],
        raw: true,
      });

      return collectionData;
    } catch (error) {
      this.logger.error('Error occurred in checkIsCelebrationCollection ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async getMemoryList(userID) {
    try {
      const collectionIDsResult = await this.collection.findAll({
        where: { user_id: userID, is_default: false, is_system: false },
        attributes: ['id'],
        raw: true,
      });
      const collectionIDs = collectionIDsResult.map(
        (collectionID) => collectionID.id
      );

      const memoryIDsResult = await this.memory.findAll({
        where: { owner_id: userID },
        include: [
          {
            model: MemoryIntoCollection,
            where: { collection_id: { [Op.in]: collectionIDs } },
          },
        ],
        attributes: ['id'],
        distinct: true,
        raw: true,
      });

      const memoryIDs = memoryIDsResult.map((memoryID) => memoryID.id);

      return memoryIDs;
    } catch (error) {
      this.logger.error('Error occurred in getMemoryList ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  containsOnlyLettersAndHyphens(str) {
    return /^[a-zA-Z-]+$/.test(str);
  }

  async execute() {
    let collectionMemories;
    let predicate;
    const { pageIndex, pageSize, collectionID } = this.request.query;
    const loggedInUser = this.request.user;
    const { headers } = this.request;
    let slug;
    let decodedCollectionID;
    let collectionPredicate = {};
    if (this.containsOnlyLettersAndHyphens(collectionID)) {
      slug = collectionID;
    } else {
      const decodeCollectionID = decodeHashIDToSequenceID(collectionID);
      [decodedCollectionID] = decodeCollectionID;
      this.validate(decodedCollectionID);
    }

    let mappedDataObject = {};
    await this.authorize(
      [Role.Alumni, Role.Superadmin, Role.Supervisor],
      loggedInUser,
      headers
    );
    const userID = loggedInUser.sub;

    if (slug) {
      collectionPredicate = { slug };
    } else {
      collectionPredicate = { id: decodedCollectionID };
    }
    const collectionData = await this.collection.findOne({
      where: collectionPredicate,
      attributes: ['id', 'name', 'is_system', 'is_default'],
      raw: true,
    });
    decodedCollectionID = collectionData.id;

    if (!collectionData) {
      throw new HttpError(404, this.request.t('RECORD_NOT_FOUND'));
    }
    predicate = {
      where: {
        '$MemoryIntoCollections.collection_id$': decodedCollectionID,
        '$MemoryIntoCollections.is_deleted$': false,
        owner_id: userID,
      },
    };

    if (decodedCollectionID === SystemCollections.AllMemories) {
      predicate = {
        where: {
          '$MemoryIntoCollections.collection_id$': decodedCollectionID,
          '$MemoryIntoCollections.is_deleted$': false,
          [Op.or]: [
            { '$Memory.owner_id$': userID },
            {
              [Op.and]: [
                { '$MemoryCollaborators.user_id$': userID },
                { '$MemoryCollaborators.join_status$': true },
              ],
            },
          ],
          status: { [Op.ne]: MemoryStatusType.Deleted },
        },
      };
    } else if (decodedCollectionID === SystemCollections.Drafts) {
      predicate = {
        where: {
          '$MemoryIntoCollections.collection_id$': decodedCollectionID,
          '$MemoryIntoCollections.is_deleted$': false,
          status: MemoryStatusType.Drafts,
          [Op.or]: [
            { owner_id: userID },
            {
              [Op.and]: [
                { '$MemoryCollaborators.user_id$': userID },
                { '$MemoryCollaborators.join_status$': true },
              ],
            },
          ],
        },
      };
    } else if (decodedCollectionID === SystemCollections.Published) {
      predicate = {
        where: {
          '$MemoryIntoCollections.collection_id$': decodedCollectionID,
          '$MemoryIntoCollections.is_deleted$': false,
          status: MemoryStatusType.Publish,
          [Op.or]: [
            { owner_id: userID },
            {
              [Op.and]: [
                { '$MemoryCollaborators.user_id$': userID },
                { '$MemoryCollaborators.join_status$': true },
              ],
            },
          ],
        },
      };
    } else if (
      collectionData.name === SystemCollections.CollaborationCollectionStr
    ) {
      predicate = {
        where: {
          '$MemoryIntoCollections.collection_id$': decodedCollectionID,
          '$MemoryIntoCollections.is_deleted$': false,
          [Op.or]: [
            { owner_id: userID },
            {
              [Op.and]: [
                { '$MemoryCollaborators.user_id$': userID },
                { '$MemoryCollaborators.join_status$': true },
              ],
            },
          ],
          status: {
            [Op.in]: [MemoryStatusType.Publish, MemoryStatusType.Drafts],
          },
          is_collaborator: true,
        },
      };
    } else if (
      collectionData.name === SystemCollections.UnsortedCollectionStr
    ) {
      const memoryIDs = await this.getMemoryList(userID);
      predicate = {
        where: {
          '$Memory.owner_id$': userID,
          '$Memory.id$': { [Op.notIn]: memoryIDs },
          '$Memory.is_deleted$': false,
        },
      };
    } else {
      const recentlyDeletedCollection =
        await this.getRecentlyDeletedCollectionID();
      if (
        recentlyDeletedCollection &&
        recentlyDeletedCollection.id === decodedCollectionID
      ) {
        predicate = {
          where: {
            '$MemoryIntoCollections.collection_id$':
              recentlyDeletedCollection.id,
            '$MemoryIntoCollections.is_deleted$': false,
            status: MemoryStatusType.Deleted,
            owner_id: userID,
          },
        };
      }
    }

    const include = [
      {
        model: MemoryIntoCollection,
        attributes: [],
        required: false,
      },
      {
        model: MemoryCollaborator,
        attributes: [],
        where: { join_status: true },
        required: false,
      },
    ];
    // Check celerated collection
    const result = await this.checkIsCelebrationCollection(decodedCollectionID);

    // // return only published memories for the collection shared user
    if (result && result.length > 0) {
      predicate = {
        where: {
          collection_id: decodedCollectionID,
          is_deleted: false,
          '$Memory.status$': MemoryStatusType.Publish,
        },
      };
    }

    try {
      const { limit, offset } = generalUtils.getPagination(pageIndex, pageSize);

      const response = await this.memory.findAndCountAll({
        limit,
        offset,
        ...predicate,
        include,
        attributes: [
          'id',
          'subject',
          'date',
          'published_at',
          'created_at',
          'updated_at',
          'status',
          'owner_id',
          'is_collaborator',
        ],
        distinct: true,
        subQuery: false,
        order: [['updated_at', 'DESC']],
      });
      collectionMemories = generalUtils.getPagingData(
        response,
        pageIndex,
        limit
      );

      mappedDataObject = mapCollectionMemoriesResData(
        collectionMemories.dataItems,
        collectionData
      );

      // this.logger.info(`Get Collection :: ${JSON.stringify(mappedDataObject)}`);
      return {
        data: mappedDataObject,
        page: collectionMemories.page,
        msgCode: 'DATA_SUCCESS',
      };
    } catch (error) {
      this.logger.error('Error occurred in GetCollectionMemoriesUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new GetCollectionMemoriesUseCase(
      request,
      response,
      Memory,
      Collection,
      MemoryIntoCollection,
      MemoryCollaborator
    );
    return useCase;
  }
};
