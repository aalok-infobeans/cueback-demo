/* eslint-disable no-param-reassign */
/* eslint-disable camelcase */
/* eslint-disable no-await-in-loop */
const { Op } = require('sequelize');
const BaseUseCase = require('../../BaseUseCase');
const {
  Collection,
  MemoryIntoCollection,
  Memory,
  CollectionShare,
  MemoryCollaborator,
} = require('../../../models');
const Role = require('../../../common/enumerations/Role');
const {
  getMemoryDetails,
  getMemoryDetailsForSharedCollection,
  getMemoryDetailsForRecentlyDeletedCollection,
  getMemoryDetailsForUnsortedCollection,
} = require('../../../query/rawQuery');
const {
  mapCollectionWithMemoryDetailsRes,
  createPinnedAndOtherCollectionsObject,
} = require('../../../core/collectionUtils');
const { getImageUrlsFromMemoryContent } = require('../../../core/memoryUtils');
const SystemCollection = require('../../../common/enumerations/SystemCollections');
const MemoryStatusType = require('../../../common/enumerations/MemoryStatusType');
const Visibility = require('../../../common/enumerations/CollectionVisibility');

module.exports = class GetCollectionWithMemoryDetails extends BaseUseCase {
  constructor(request, response, collection, memoryIntoCollection, memory) {
    super(request, response);
    this.collection = collection;
    this.memoryIntoCollection = memoryIntoCollection;
    this.memory = memory;
    this.logger = this.logger.getContext('', {
      file: 'GetCollectionWithMemoryDetails.js',
    });
  }

  async sortCollectionNameAlphabetically(collectionItems) {
    const topCollectionNames = [
      SystemCollection.AllMemoriesStr,
      SystemCollection.PublishedStr,
      SystemCollection.DraftsStr,
      SystemCollection.CollaborationCollectionStr,
      SystemCollection.RecentlyDeletedStr,
    ];
    const topCollections = topCollectionNames.map((item) =>
      collectionItems.find((collectionObj) => collectionObj.name === item)
    );
    const restItems = collectionItems
      .filter((item) => !topCollectionNames.includes(item.name))
      .sort(
        (a, b) =>
          /^[0-9]/.test(a.name.trim()) - /^[0-9]/.test(b.name.trim()) ||
          a.name
            .trim()
            .localeCompare(b.name.trim(), undefined, { numeric: true })
      );
    const sortedArray = topCollections.concat(restItems);
    return sortedArray;
  }

  async getUserCollections(predicate) {
    const result = await this.collection.findAll({
      ...predicate,
      attributes: [
        'id',
        'name',
        'slug',
        'is_default',
        'is_system',
        'is_pinned',
        'is_celebration_of_life',
        'visibility',
        'user_id',
      ],
    });
    return result;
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

  async getMemoryCount(collectionID, userID, collectionData) {
    let predicate;

    const include = [
      {
        model: MemoryIntoCollection,
        attributes: [],
      },
      {
        model: MemoryCollaborator,
        attributes: [],
        where: { join_status: true },
        required: false,
      },
    ];

    if (collectionData.is_system) {
      predicate = {
        where: {
          '$Memory.status$': { [Op.ne]: MemoryStatusType.Deleted },
          [Op.or]: [
            { '$Memory.owner_id$': userID },
            {
              [Op.and]: [
                { '$MemoryCollaborators.user_id$': userID },
                { '$MemoryCollaborators.join_status$': true },
              ],
            },
          ],
          '$MemoryIntoCollections.collection_id$': collectionID,
          '$MemoryIntoCollections.is_deleted$': false,
        },
      };
      if (collectionData.name === SystemCollection.RecentlyDeletedStr) {
        predicate = {
          where: {
            '$Memory.owner_id$': userID,
            '$MemoryIntoCollections.collection_id$': collectionID,
            '$MemoryIntoCollections.is_deleted$': false,
          },
        };
      }
      if (collectionData.name === SystemCollection.UnsortedCollectionStr) {
        const memoryIDs = await this.getMemoryList(userID);
        predicate = {
          where: {
            '$Memory.owner_id$': userID,
            '$Memory.id$': { [Op.notIn]: memoryIDs },
            '$Memory.is_deleted$': false,
          },
        };
      }
      if (collectionData.name === SystemCollection.CollaborationCollectionStr) {
        predicate = {
          where: {
            '$Memory.status$': {
              [Op.in]: [MemoryStatusType.Publish, MemoryStatusType.Drafts],
            },
            '$Memory.is_collaborator$': true,
            [Op.or]: [
              { '$Memory.owner_id$': userID },
              {
                [Op.and]: [
                  { '$MemoryCollaborators.user_id$': userID },
                  { '$MemoryCollaborators.join_status$': true },
                ],
              },
            ],
            '$MemoryIntoCollections.collection_id$': collectionID,
            '$MemoryIntoCollections.is_deleted$': false,
          },
        };
      }
    } else if (collectionData.visibility === Visibility.Shared) {
      predicate = {
        where: {
          '$Memory.status$': MemoryStatusType.Publish,
          '$MemoryIntoCollections.collection_id$': collectionID,
          '$MemoryIntoCollections.is_deleted$': false,
        },
      };
    } else {
      predicate = {
        where: {
          '$Memory.owner_id$': userID,
          '$MemoryIntoCollections.collection_id$': collectionID,
          '$MemoryIntoCollections.is_deleted$': false,
        },
      };
    }
    const result = await this.memory.findAndCountAll({
      ...predicate,
      include,
      attributes: ['id'],
      distinct: true,
      raw: true,
      order: [[`updated_at`, 'DESC']],
    });
    return { memoryCount: result.count, rows: result.rows };
  }

  async addPreviewImageAndImageCountToCollectionMemories(collection) {
    for (let i = 0; i < collection.length; i += 1) {
      const content = collection[i].memoryDetails.details;
      const imagesUrls = await getImageUrlsFromMemoryContent(content);
      collection[i].memoryDetails.image =
        imagesUrls && imagesUrls.length > 0 ? imagesUrls[0] : '';
    }
  }

  async findMemoryDetails(collectionResult, userID) {
    const data = [];
    let memoryResponseData;

    for (let i = 0; i < collectionResult.length; i += 1) {
      const collectionData = collectionResult[i];
      const memoryCounter = await this.getMemoryCount(
        collectionData.id,
        userID,
        collectionData
      );

      if (collectionData.name === SystemCollection.RecentlyDeletedStr) {
        memoryResponseData = await getMemoryDetailsForRecentlyDeletedCollection(
          collectionData.id,
          userID,
          true
        );
      } else if (collectionData.visibility === Visibility.Shared) {
        memoryResponseData = await getMemoryDetailsForSharedCollection(
          collectionData.id,
          userID,
          false
        );
      } else if (
        collectionData.name === SystemCollection.UnsortedCollectionStr
      ) {
        const [memory] = memoryCounter.rows;
        const memoryID = memory ? memory.id : null;
        memoryResponseData = await getMemoryDetailsForUnsortedCollection(
          memoryID
        );
      } else {
        memoryResponseData = await getMemoryDetails(
          collectionData.id,
          userID,
          false
        );
      }

      const mappedData = mapCollectionWithMemoryDetailsRes(
        collectionData,
        memoryResponseData,
        memoryCounter
      );
      data.push(mappedData);
    }

    await this.addPreviewImageAndImageCountToCollectionMemories(data);

    const sortedCollectionArray = await this.sortCollectionNameAlphabetically(
      data
    );
    const pinnedAndOtherCollectionsObject =
      createPinnedAndOtherCollectionsObject(sortedCollectionArray);
    return pinnedAndOtherCollectionsObject;
  }

  async execute() {
    const { headers } = this.request;
    const loggedInUser = this.request.user;
    const userID = loggedInUser.sub;
    await this.authorize(
      [Role.Alumni, Role.Superadmin, Role.Supervisor],
      loggedInUser,
      headers
    );

    let predicate;
    if (userID) {
      predicate = {
        where: {
          [Op.or]: [
            { '$Collection.user_id$': userID },
            { is_system: true },
            { '$CollectionShares.user_id$': userID },
          ],
          is_default: { [Op.ne]: true },
          is_deleted: { [Op.eq]: false },
        },
        include: {
          model: CollectionShare,
          attributes: ['user_id'],
        },
      };
    }

    try {
      let mappedResult;
      const userCollections = await this.getUserCollections(predicate);
      let msgCode = 'NO_DATA_FOUND';
      if (userCollections && userCollections.length) {
        mappedResult = await this.findMemoryDetails(userCollections, userID);
        msgCode = 'DATA_SUCCESS';
      }
      return {
        data: mappedResult,
        msgCode,
      };
    } catch (error) {
      this.logger.error('Error occurred in GetCollectionWithMemoryDetails ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  static create(request, response) {
    const useCase = new GetCollectionWithMemoryDetails(
      request,
      response,
      Collection,
      MemoryIntoCollection,
      Memory,
      CollectionShare,
      MemoryCollaborator
    );
    return useCase;
  }
};
