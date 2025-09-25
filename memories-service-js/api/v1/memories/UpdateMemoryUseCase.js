/* eslint-disable no-restricted-syntax */
/* eslint-disable no-await-in-loop */
/* eslint-disable camelcase */
const HttpError = require('standard-http-error');
const { Op } = require('sequelize');
const moment = require('moment');
const {
  decodeHashIDToSequenceID,
  encodeSequenceIDToHashID,
  decodeHashIDToSequenceIDNumber,
} = require('../../../core/hashidUtils');
const BaseUseCase = require('../../BaseUseCase');
const {
  Memory,
  MemoryShare,
  MemoryWhoElseWasThere,
  MemoryCollaborator,
  MemoryIntoCollection,
  MemoryTag,
  Collection,
  CollectionShare,
} = require('../../../models');
const db = require('../../../models');
const Role = require('../../../common/enumerations/Role');
const NotificationTypeEnum = require('../../../common/enumerations/NotificationTypeEnum');
const {
  createMemoryShareObject,
  mapData,
  createWhoElseWasThereObject,
  createCollaboratorsObject,
  createAllFriendMemoryShareObject,
  createMemoryTagsObject,
  getMediaUrlsFromMemoryContent,
  compareOldAndNewMediaLinks,
  buildInlineMediaData,
  mapcollectionShareDetails,
} = require('../../../core/memoryUtils');
const {
  createMemoryCollectionObject,
  mapHashValuesToCollectionId,
} = require('../../../core/collectionUtils');
const WhoCanSeeMemory = require('../../../common/enumerations/WhoCanSeeMemory');
const MemoryStatusType = require('../../../common/enumerations/MemoryStatusType');
const SystemCollections = require('../../../common/enumerations/SystemCollections');
const TypesenseCollection = require('../../../common/enumerations/TypesenseCollection');
const AppType = require('../../../common/enumerations/AppType');
const Platform = require('../../../common/enumerations/PlatformType');
const GoogleMapApi = require('../../../services/map/googleMapApi');
const PublicMemoryStatus = require('../../../common/enumerations/PublicMemoryStatus');

const {
  callUserService,
  callMediaService,
  callMemoryService,
  callNotificationService,
} = require('../../../core/serviceCallUtils');
const { deleteCachedData } = require('../../../core/redisUtils');
const {
  updateIndex,
  mapMemoryResponseData,
} = require('../../../core/typesenseUtils');

const { envData } = require('../../../config/config');

const {
  S3_TEMP_BUCKET_NAME,
  CACHE_PREFIX,
  MEMORY_CONTENT_MAX_SIZE,
  ENABLE_GLOBAL_SEARCH = 0,
  INTERNAL_CALL_USERNAME,
  INTERNAL_CALL_PASSWORD,
  MEDIA_SERVICE_API_HOSTNAME,
} = envData;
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

const headersObj = {
  username: INTERNAL_CALL_USERNAME,
  password: INTERNAL_CALL_PASSWORD,
  apptype: AppType.MicroService,
  platform: Platform.Other,
};
module.exports = class UpdateMemoryUseCase extends BaseUseCase {
  constructor(
    request,
    response,
    memory,
    memoryShare,
    memoryWhoElseWasThere,
    googleMapApi,
    memoryCollaborator,
    memoryIntoCollection,
    memoryTag,
    collection,
    collectionShare
  ) {
    super(request, response);
    this.memoryShare = memoryShare;
    this.memory = memory;
    this.memoryWhoElseWasThere = memoryWhoElseWasThere;
    this.googleMapApi = googleMapApi;
    this.memoryCollaborator = memoryCollaborator;
    this.memoryIntoCollection = memoryIntoCollection;
    this.memoryTag = memoryTag;
    this.collection = collection;
    this.collectionShare = collectionShare;
    this.logger = this.logger.getContext('', {
      file: 'UpdateMemoryUseCase.js',
    });
  }

  validate(decodeMemoryID, decodedCollectionID) {
    const decodedCollectionIDs = decodedCollectionID.flatMap((num) => num);
    const intersection = SystemCollections.getList().filter((element) =>
      decodedCollectionIDs.includes(element)
    );
    const { occurred, content, author } = this.request.body;
    const loggedInUser = this.request.user;
    const authorID = loggedInUser.sub;
    const { memoryID } = this.request.params;
    const today = moment();
    const occurredNew = moment(occurred).startOf('day').unix();
    const tomorrow = moment(today).add(1, 'days').startOf('day').unix();
    const contentSize = new TextEncoder().encode(
      JSON.stringify(content)
    ).length;
    const contentSizeInKiloBytes = contentSize / 1024;
    if (!memoryID) {
      throw new HttpError(400, this.request.t('MEMORY_ID_EMPTY'));
    }
    if (author !== authorID) {
      throw new HttpError(400, this.request.t('INVALID_AUTHOR'));
    }
    if (!decodeMemoryID.length) {
      throw new HttpError(400, this.request.t('INVALID_MEMORY_ID'));
    }

    if (occurred && occurredNew >= tomorrow) {
      throw new HttpError(400, this.request.t('RESTRICT_OCCURRED_FUTURE_DATE'));
    }

    if (intersection.length > 0) {
      throw new HttpError(
        400,
        this.request.t('SYSTEM_COLLECTIONS_NOT_ALLOWED')
      );
    }
    if (contentSizeInKiloBytes >= MEMORY_CONTENT_MAX_SIZE) {
      throw new HttpError(400, this.request.t('MEMORY_CONTENT_IS_TOO_LARGE'));
    }
  }

  validatePromptId(decodePromptID) {
    const { body } = this.request;
    if (body.promptID && !decodePromptID.length) {
      throw new HttpError(400, this.request.t('INVALID_PROMPT_ID'));
    }
  }

  async getMemoryShareUser(memoryID, selectedFriends) {
    let selectedFriendsList = selectedFriends;
    try {
      const memorySharedUser = await this.memoryShare.findAll({
        where: { memory_id: +memoryID },
        attributes: ['user_id'],
        raw: true,
      });
      const memorySharedUserID = memorySharedUser.map((item) => item.user_id);
      if (!selectedFriends || selectedFriends.length === 0) {
        selectedFriendsList = [];
      }
      const userIDToDeleteCache = [
        ...new Set([...memorySharedUserID, ...selectedFriendsList]),
      ];
      return userIDToDeleteCache;
    } catch (error) {
      this.logger.error('Error occurred in getMemoryShareUser ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async deleteCacheForSharedUsers(memorySharedUser, key, authorID) {
    try {
      await deleteCachedData(`${redisKey}-${authorID}-${key}`);
      for (let i = 0; i < memorySharedUser.length; i += 1) {
        const userID = memorySharedUser[i];
        await Promise.all([
          deleteCachedData(`${redisKeyForRecentMemoryID}-${userID}`),
          deleteCachedData(`${redisKeyForTimelineMemoryID}-${userID}`),
          deleteCachedData(
            `${redisKeyForMeAndSharedMemoryIDForRecent}-${userID}`
          ),
          deleteCachedData(
            `${redisKeyForMeAndSharedMemoryIDForTimeline}-${userID}`
          ),
          deleteCachedData(
            `${redisKeyForOnlySharedMemoryIDForRecent}-${userID}`
          ),
          deleteCachedData(
            `${redisKeyForOnlySharedMemoryIDForTimeline}-${userID}`
          ),
          deleteCachedData(`${redisKeyForPublicMemoryIDForRecent}-${userID}`),
          deleteCachedData(`${redisKeyForMePublicMemoryIDForRecent}-${userID}`),
          deleteCachedData(
            `${redisKeyForMeFriendsPublicMemoryIDForRecent}-${userID}`
          ),
          deleteCachedData(
            `${redisKeyForPublicFriendsMemoryIDForRecent}-${userID}`
          ),
        ]);
      }
    } catch (error) {
      this.logger.error('Error occurred in deleteCacheForSharedUsers ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async removeMemoryShare(memoryID, t, selectedFriends, authorID) {
    try {
      const memorySharedUser = await this.getMemoryShareUser(
        memoryID,
        selectedFriends
      );

      await this.memoryShare.destroy({
        where: { memory_id: +memoryID },
        transaction: t,
      });
      if (memorySharedUser && memorySharedUser.length > 0) {
        await this.deleteCacheForSharedUsers(
          memorySharedUser,
          memoryID,
          authorID
        );
      }
    } catch (error) {
      this.logger.error('Error occurred in removeMemoryShare ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async updateMemoryShare(selectedFriends, memoryID, t, authorID) {
    try {
      await this.removeMemoryShare(+memoryID, t, selectedFriends, authorID);
      if (selectedFriends && selectedFriends.length) {
        const memoryShareObject = createMemoryShareObject(
          selectedFriends,
          +memoryID
        );
        await this.memoryShare.bulkCreate(memoryShareObject, {
          transaction: t,
        });
      }
    } catch (error) {
      this.logger.error('Error occurred in updateMemoryShare ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async removeWhoElseWasThere(memoryID, t) {
    try {
      await this.memoryWhoElseWasThere.destroy({
        where: { memory_id: +memoryID },
        transaction: t,
      });
    } catch (error) {
      this.logger.error('Error occurred in removeWhoElseWasThere ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async updateWhoElseWasThere(whoElseWasThere, memoryID, t) {
    try {
      const memoryWhoElseWasThereObject = createWhoElseWasThereObject(
        whoElseWasThere,
        +memoryID
      );
      await this.removeWhoElseWasThere(+memoryID, t);
      const memoryWhoElseWasThereData =
        await this.memoryWhoElseWasThere.bulkCreate(
          memoryWhoElseWasThereObject,
          { transaction: t }
        );
      this.logger.info(
        `Update memory WhoElseWasThere data :: ${JSON.stringify(
          memoryWhoElseWasThereData
        )}`
      );
    } catch (error) {
      this.logger.error('Error occurred in updateWhoElseWasThere ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async removeCollaborator(memoryID, t) {
    try {
      await this.memoryCollaborator.destroy({
        where: { memory_id: +memoryID },
        transaction: t,
      });
    } catch (error) {
      this.logger.error('Error occurred in removeWhoElseWasThere ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async updateCollaborator(collaborators, memoryID, t) {
    try {
      const memoryCollaboratorObject = createCollaboratorsObject(
        collaborators,
        +memoryID
      );
      await this.removeCollaborator(+memoryID, t);
      const memoryCollaboratorData = await this.memoryCollaborator.bulkCreate(
        memoryCollaboratorObject,
        { transaction: t }
      );
      this.logger.info(
        `Update memory Collaborator data :: ${JSON.stringify(
          memoryCollaboratorData
        )}`
      );
    } catch (error) {
      this.logger.error('Error occurred in updateCollaborator ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async getCollaborationsCollectionID() {
    try {
      // Need DB call to get sequential ID of collaborations collection as it will different in other environment
      const collaborationCollection = await this.collection.findOne({
        where: {
          name: SystemCollections.CollaborationCollectionStr,
          is_system: true,
          is_pinned: true,
          is_deleted: false,
        },
        atrributes: ['id', 'name'],
        raw: true,
      });
      return collaborationCollection;
    } catch (error) {
      this.logger.error('Error occurred in getCollaborationsCollectionID ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async updateMemoryToCollections(collectionID, memoryID, t) {
    const mappedData = createMemoryCollectionObject(collectionID, memoryID);
    const collaborationCollection = await this.getCollaborationsCollectionID();
    const collaborationCollectionID = collaborationCollection.id || null;
    try {
      await this.memoryIntoCollection.destroy({
        where: {
          memory_id: +memoryID,
          collection_id: {
            [Op.notIn]: [
              SystemCollections.AllMemories,
              SystemCollections.Drafts,
              SystemCollections.Published,
              collaborationCollectionID,
            ],
          },
        },
        transaction: t,
      });
      await this.memoryIntoCollection.bulkCreate(mappedData, {
        transaction: t,
      });
    } catch (error) {
      this.logger.error('Error occurred in updateMemoryToCollections ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  getFriendsID(friends) {
    const friendsIDs = friends.map((item) => item.userID);
    return friendsIDs;
  }

  async updateAllFreindsToMemoryShare(friends, memoryID, t, authorID) {
    const memoryShareObject = createAllFriendMemoryShareObject(
      friends,
      memoryID
    );
    const friendsIDs = this.getFriendsID(friends);
    try {
      await this.removeMemoryShare(+memoryID, t, friendsIDs, authorID);
      await this.memoryShare.bulkCreate(memoryShareObject, {
        transaction: t,
      });
    } catch (error) {
      this.logger.error('Error occurred in updateAllFreindsToMemoryShare ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async getAllFriendsOfUser(authorID) {
    headersObj.userid = authorID;
    const headers = headersObj;
    const friends = await callUserService({
      endPoint: '/v1/users/friends/list/',
      headers,
      methodName: 'GET',
    });
    if (friends && friends.data.length === 0) {
      return [];
    }
    return friends.data;
  }

  async memoryShareWithAllFriends(memoryID, t, authorID) {
    try {
      const friends = await this.getAllFriendsOfUser(authorID);
      if (friends && friends.length === 0) {
        throw new HttpError(400, this.request.t('FRIEND_LIST_EMPTY'));
      }
      await this.updateAllFreindsToMemoryShare(friends, memoryID, t, authorID);
    } catch (error) {
      this.logger.error('Error occurred in memoryShareWithAllFriends ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async updateMemoryTags(tags, memoryID, t) {
    const memoryTagsObject = createMemoryTagsObject(tags, memoryID);
    try {
      await this.memoryTag.destroy({
        where: { memory_id: +memoryID },
        transaction: t,
      });
      const memoryTagsData = await this.memoryTag.bulkCreate(memoryTagsObject, {
        transaction: t,
      });
      this.logger.info(
        `Update memory tags data :: ${JSON.stringify(memoryTagsData)}`
      );
    } catch (error) {
      this.logger.error('Error occurred in updateMemoryTags ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async updateNewMediaUrls(memoryID, mediaData, authorID) {
    const requestBody = {
      bucket: S3_TEMP_BUCKET_NAME,
      media: mediaData,
      memoryID,
      uploadedBy: authorID,
    };
    try {
      const headers = headersObj;
      const response = await callMediaService({
        endPoint: '/v1/media/content/',
        headers,
        methodName: 'POST',
        requestBody,
      });
      return response;
    } catch (error) {
      this.logger.error('Error occurred in updateNewMediaUrls ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async deletePermanentMediaUrls(mediaID) {
    try {
      const headers = headersObj;
      await callMediaService({
        endPoint: `/v1/media/soft/${mediaID}`,
        headers,
        methodName: 'DELETE',
        requestBody: {},
      });
    } catch (error) {
      this.logger.error('Error occurred in deletePermanentMediaUrls ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async deleteUnprocessedMediaUrls(memoryID, unprocessedUrls) {
    try {
      const headers = headersObj;
      await callMediaService({
        endPoint: `/v1/media/unprocessed/soft`,
        headers,
        methodName: 'DELETE',
        requestBody: {
          contentID: memoryID,
          unprocessedMediaToBeDeleted: unprocessedUrls,
        },
      });
    } catch (error) {
      this.logger.error('Error occurred in deleteUnprocessedMediaUrls ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async removeAndUpdateMemoryToCollection(status, decodedMemoryID, t) {
    let decodedCollectionID;
    if (status === MemoryStatusType.Drafts) {
      decodedCollectionID = SystemCollections.Drafts;
    }

    if (status === MemoryStatusType.Publish) {
      decodedCollectionID = SystemCollections.Published;
    }

    try {
      await this.memoryIntoCollection.destroy({
        where: {
          memory_id: +decodedMemoryID,
          collection_id: {
            [Op.in]: [SystemCollections.Drafts, SystemCollections.Published],
          },
        },
        transaction: t,
      });
      const result = await this.memoryIntoCollection.create(
        {
          memory_id: +decodedMemoryID,
          collection_id: decodedCollectionID,
        },
        { transaction: t }
      );
      this.logger.info(`Update memory data :: ${JSON.stringify(result)}`);
    } catch (error) {
      this.logger.error(
        'Error occurred in removeAndUpdateCollectionToMemory ::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  async memoryShareWithCollectionMembers(memoryID, t, authorID, collectionID) {
    try {
      const collectionMembers = {};
      const collectionShareDetails = await this.getCollectionSharedFriends(
        collectionID
      );
      collectionMembers.data = mapcollectionShareDetails(
        collectionShareDetails
      );
      if (collectionMembers && collectionMembers.data.length === 0) {
        throw new HttpError(
          400,
          this.request.t('COLLECTION_MEMBER_LIST_EMPTY')
        );
      }
      await this.updateAllFreindsToMemoryShare(
        collectionMembers.data,
        memoryID,
        t,
        authorID
      );
    } catch (error) {
      this.logger.error(
        'Error occurred in memoryShareWithCollectionMembers ::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  // Get and check celebration collection details

  async checkIsCelebrationCollection(collectionIds) {
    try {
      const collectionData = await this.collection.findAll({
        where: { id: collectionIds, is_celebration_of_life: true },
        attributes: ['id', 'is_celebration_of_life'],
        raw: true,
      });
      if (collectionData && collectionIds.length > 1) {
        throw new HttpError(
          400,
          this.request.t('SELECT_ONLY_CELEBRATION_COLLECTION')
        );
      }
      if (collectionData && collectionData.length > 0) {
        return true;
      }
      return false;
    } catch (error) {
      this.logger.error('Error occurred in checkIsCelebrationCollection ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async getCollectionSharedFriends(collectionID) {
    const decodedCollectionID = mapHashValuesToCollectionId(collectionID);
    try {
      const collectionShareDetails = await this.collectionShare.findAll({
        where: { collection_id: decodedCollectionID },
        raw: true,
      });
      return collectionShareDetails;
    } catch (error) {
      this.logger.error('Error occurred in getCollectionSharedFriends ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async getMemoryDetails(userID, memoryHashID) {
    let memoryObj = {};
    const getMemoriesEndPoint = '/v1/memories/';
    try {
      headersObj.userid = userID;
      const headers = headersObj;
      memoryObj = await callMemoryService({
        endPoint: `${getMemoriesEndPoint}${memoryHashID}`,
        headers,
        methodName: 'GET',
      });
      return memoryObj.data;
    } catch (error) {
      this.logger.error(
        'Error occurred in getMemoryDetails during Memory Service call ::'
      );
      this.logger.error(error.stack);
      throw error;
    }
  }

  async deleteMemoryCache(friends) {
    try {
      for (let i = 0; i < friends.length; i += 1) {
        const { userID } = friends[i];
        await Promise.all([
          deleteCachedData(`${redisKeyForRecentMemoryID}-${userID}`),
          deleteCachedData(`${redisKeyForTimelineMemoryID}-${userID}`),
          deleteCachedData(
            `${redisKeyForMeAndSharedMemoryIDForRecent}-${userID}`
          ),
          deleteCachedData(
            `${redisKeyForMeAndSharedMemoryIDForTimeline}-${userID}`
          ),
          deleteCachedData(
            `${redisKeyForOnlySharedMemoryIDForRecent}-${userID}`
          ),
          deleteCachedData(
            `${redisKeyForOnlySharedMemoryIDForTimeline}-${userID}`
          ),
          deleteCachedData(`${redisKeyForPublicMemoryIDForRecent}-${userID}`),
          deleteCachedData(`${redisKeyForMePublicMemoryIDForRecent}-${userID}`),
          deleteCachedData(
            `${redisKeyForMeFriendsPublicMemoryIDForRecent}-${userID}`
          ),
          deleteCachedData(
            `${redisKeyForPublicFriendsMemoryIDForRecent}-${userID}`
          ),
        ]);
      }
    } catch (error) {
      this.logger.error('Error occurred in deleteMemoryCache ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async deleteMemoryCacheID(userID) {
    try {
      headersObj.userid = userID;
      const headers = headersObj;
      const friends = await callUserService({
        endPoint: '/v1/users/friends/list/',
        headers,
        methodName: 'GET',
      });
      if (friends && friends.data.length) {
        await this.deleteMemoryCache(friends.data);
      }
    } catch (error) {
      this.logger.error('Error occurred in deleteMemoryCacheID ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async getCurrentMemoryShareNotificationsForMemory(memoryID, fromUserID) {
    try {
      const requestData = {
        fromUserID: [fromUserID],
        memoryID: [memoryID],
        notificationType: [NotificationTypeEnum.MemorySharedWithUser],
      };

      const requestParams = {
        endPoint: '/v1/notifications/all',
        headers: headersObj,
        methodName: 'POST',
        requestBody: requestData,
      };

      const notificationsResponse = await callNotificationService(
        requestParams
      );

      return notificationsResponse.data;
    } catch (error) {
      this.logger.error(
        `Error occured in calling notification service for current notifications: ${error.message}`
      );
      throw new Error(
        `Error occured in calling notification service for current notifications`
      );
    }
  }

  async sendNotificationToSharedUsers(
    incomingMemory,
    oldMemory,
    memoryID,
    authorID,
    t
  ) {
    const { whocansee, selectedFriends } = incomingMemory;

    // check how many users are notified about this memory share
    const currentNotificationData =
      await this.getCurrentMemoryShareNotificationsForMemory(
        memoryID,
        authorID
      );

    let alreadyNotified = [];
    if (currentNotificationData && currentNotificationData.length) {
      alreadyNotified = currentNotificationData.map((item) => {
        const toUserId = item.to_user_id;
        return toUserId;
      });
    }

    let toBeNotified = [];
    switch (whocansee) {
      case WhoCanSeeMemory.AllFriends:
      case WhoCanSeeMemory.Public:
        toBeNotified = await this.getAllFriendsOfUser(authorID);
        if (toBeNotified && toBeNotified.length) {
          toBeNotified = toBeNotified.map((item) => item.userID);
        } else {
          toBeNotified = [];
        }
        break;

      case WhoCanSeeMemory.SelectedFriends:
        toBeNotified = selectedFriends || [];
        break;
      default:
        break;
    }

    let idsToNotify = [];
    if (alreadyNotified && alreadyNotified.length) {
      idsToNotify = toBeNotified.filter((id) => !alreadyNotified.includes(id));
    } else {
      idsToNotify = toBeNotified;
    }

    if (idsToNotify && idsToNotify.length) {
      for (const toUserId of idsToNotify) {
        const notificationData = {
          fromUserId: authorID,
          toUserId,
          notificationType: NotificationTypeEnum.MemorySharedWithUser,
          memoryID: encodeSequenceIDToHashID(memoryID),
          data: { memoryTitle: incomingMemory.title || oldMemory.subject },
        };

        const requestParams = {
          endPoint: '/v1/notifications',
          headers: headersObj,
          methodName: 'POST',
          requestBody: notificationData,
        };

        const response = await callNotificationService(requestParams);
      }
    }
  }

  async execute() {
    let decodedCollectionID = [];
    const { body, headers } = this.request;
    const {
      selectedFriends,
      visibility,
      status,
      whoElseWasThere,
      location,
      isCollaborative,
      collaborators,
      collectionID,
      tags,
    } = body;
    const { memoryID } = this.request.params;
    const decodeMemoryID = decodeHashIDToSequenceID(memoryID); // Its output always in array format
    const [decodedMemoryID] = decodeMemoryID;
    if (collectionID && collectionID.length) {
      decodedCollectionID = mapHashValuesToCollectionId(collectionID);
    }
    this.validate(decodeMemoryID, decodedCollectionID);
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

    if (body.promptID) {
      const decodePromptID = decodeHashIDToSequenceID(body.promptID);
      this.validatePromptId(decodePromptID);
      const [decodedPromptID] = decodePromptID;
      body.promptID = decodedPromptID;
    }

    try {
      // mapped data is the updated memory we get from front end.
      // mapData already replaces all the presigned urls with object urls.
      // no need to call that method again.
      const mappedData = mapData(body);
      mappedData.updated_at = new Date();
      // memory details is the old memory we get from db for comparision.
      // this will contain the object urls - no pre-signed urls in db.
      const memoryDetails = await this.memory.findOne({
        where: { id: +decodedMemoryID, owner_id: authorID, is_deleted: false },
      });

      if (!memoryDetails) return { data: {}, msgCode: 'NOT_FOUND' };
      if (status && +status === MemoryStatusType.Publish) {
        const publishedAt = new Date();
        if (!memoryDetails.published_at) mappedData.published_at = publishedAt;
      }

      if (location && location.length) {
        const locationCoordinates = await this.googleMapApi.getLatLong(
          encodeURIComponent(location)
        );
        mappedData.latitude = locationCoordinates.latitude;
        mappedData.longitude = locationCoordinates.longitude;
      }
      if (tags && tags.length) {
        mappedData.is_tag = true;
      }
      if (+visibility === WhoCanSeeMemory.Public) {
        mappedData.memory_approve = PublicMemoryStatus.Pending;
      }
      mappedData.is_cached = false;
      const result = await db.sequelize.transaction(async (t) => {
        switch (+visibility) {
          case WhoCanSeeMemory.SelectedFriends:
            if (selectedFriends) {
              await this.updateMemoryShare(
                selectedFriends,
                +decodedMemoryID,
                t,
                authorID
              );
            }
            break;
          case WhoCanSeeMemory.AllFriends:
            await this.memoryShareWithAllFriends(+decodedMemoryID, t, authorID);
            break;
          case WhoCanSeeMemory.Public:
            await this.removeMemoryShare(+decodedMemoryID, t, [], authorID);
            break;
          case WhoCanSeeMemory.Private:
            await this.removeMemoryShare(+decodedMemoryID, t, [], authorID);
            break;
          case WhoCanSeeMemory.CollectionMembers:
            await this.memoryShareWithCollectionMembers(
              +decodedMemoryID,
              t,
              authorID,
              collectionID
            );
            break;
          default:
            break;
        }
        if (
          +status === MemoryStatusType.Drafts ||
          +status === MemoryStatusType.Publish
        ) {
          await this.removeAndUpdateMemoryToCollection(
            +status,
            decodeMemoryID,
            t
          );
        }
        if (whoElseWasThere && whoElseWasThere.length) {
          await this.updateWhoElseWasThere(
            whoElseWasThere,
            +decodedMemoryID,
            t
          );
        }
        if (isCollaborative && collaborators.length) {
          await this.updateCollaborator(collaborators, +decodedMemoryID, t);
        }
        if (collectionID) {
          await this.updateMemoryToCollections(
            decodedCollectionID,
            +decodedMemoryID,
            t
          );
        }
        if (tags && tags.length && +decodedMemoryID) {
          await this.updateMemoryTags(tags, +decodedMemoryID, t);
        }

        // UPDATE MEDIA.
        // compare the old media links with new media links.
        const oldDescription = memoryDetails.description;
        const newDescription = mappedData.description;
        const oldMediaLinks = await getMediaUrlsFromMemoryContent(
          JSON.parse(oldDescription),
          []
        );
        const newMediaLinks = await getMediaUrlsFromMemoryContent(
          JSON.parse(newDescription),
          []
        );

        const { addedLinks, removedLinks } = await compareOldAndNewMediaLinks(
          oldMediaLinks,
          newMediaLinks
        );

        if (addedLinks.length > 0) {
          // Added links will always be unprocessed/temp links.
          const mediaData = buildInlineMediaData(addedLinks);
          const mediaResponse = await this.updateNewMediaUrls(
            decodedMemoryID,
            mediaData,
            authorID
          );

          const processedImages = mediaResponse.data.images;
          const processedImageUrls = processedImages.map((item) => {
            const encodedMediaID = encodeSequenceIDToHashID(item.id);
            const url = `${MEDIA_SERVICE_API_HOSTNAME}/api/v1/media/${encodedMediaID}`;
            return url;
          });

          // Replace the image URLs in memoryData.description
          for (let i = 0; i < addedLinks.length; i += 1) {
            if (processedImageUrls[i]) {
              mappedData.description = mappedData.description.replace(
                addedLinks[i],
                processedImageUrls[i]
              );
            }
          }
        }

        if (removedLinks && removedLinks.length > 0) {
          if (removedLinks && removedLinks.length > 0) {
            const permanentMediaIds = removedLinks.map((link) => {
              const encodedMediaID = link.split('/').pop();
              const decodedMediaID =
                decodeHashIDToSequenceIDNumber(encodedMediaID);
              return decodedMediaID;
            });
            for (let i = 0; i < permanentMediaIds.length; i += 1) {
              await this.deletePermanentMediaUrls(permanentMediaIds[i]);
            }
          }
        }

        // check if we need to send notification for shared memory.

        // check if incoming status is public
        if (
          mappedData.whocansee == WhoCanSeeMemory.AllFriends ||
          mappedData.whocansee == WhoCanSeeMemory.SelectedFriends ||
          mappedData.whocansee == WhoCanSeeMemory.Public
        ) {
          // if it is, check for the share type
          mappedData.selectedFriends = selectedFriends;
          await this.sendNotificationToSharedUsers(
            mappedData,
            memoryDetails,
            decodedMemoryID,
            authorID,
            t
          );
          // for public, all friends or selected friends share type
          // check who all have been notified about this memory before,
          // if any one not been notified due to new share status
          // notify only them
          // new endpoint there to check for it.
        }

        const msgCode = await this.updateMemory(
          mappedData,
          decodedMemoryID,
          authorID,
          t
        );
        return { msgCode };
      });
      const updatedMemoryDetails = await this.getMemoryDetails(
        authorID,
        memoryID
      );
      if (visibility !== WhoCanSeeMemory.Private) {
        // Delete memoryID cache by async call
        this.deleteMemoryCacheID(authorID);
      }
      return { data: updatedMemoryDetails, msgCode: result.msgCode };
    } catch (error) {
      this.logger.error('Error occurred in UpdateMemoryUseCase ::');
      this.logger.error(error.stack);
      throw error;
    }
  }

  async updateMemory(mappedData, memoryID, authorID, t) {
    const key = memoryID;
    let memoryData;
    let msgCode;
    const isUpdate = await this.memory.update(mappedData, {
      where: { id: +memoryID },
      transaction: t,
    });
    if (isUpdate && isUpdate[0] === 1) {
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
        deleteCachedData(`${redisKeyForMePublicMemoryIDForRecent}-${authorID}`),
        deleteCachedData(
          `${redisKeyForMeFriendsPublicMemoryIDForRecent}-${authorID}`
        ),
        deleteCachedData(
          `${redisKeyForPublicFriendsMemoryIDForRecent}-${authorID}`
        ),
      ]);

      memoryData = await this.memory.findByPk(+memoryID, {
        transaction: t,
        raw: true,
      });
      // Update memory Index  in typesense for search
      if (+ENABLE_GLOBAL_SEARCH) {
        const documentData = mapMemoryResponseData([memoryData]);
        await updateIndex({
          collectionName: TypesenseCollection.Memory,
          document: documentData[0],
          documentID: encodeSequenceIDToHashID(memoryID),
        });
      }
    } else {
      msgCode = 'NOT_FOUND';
    }
    this.logger.info(`Update memory data :: ${JSON.stringify(isUpdate)}`);
    return msgCode;
  }

  static create(request, response) {
    const useCase = new UpdateMemoryUseCase(
      request,
      response,
      Memory,
      MemoryShare,
      MemoryWhoElseWasThere,
      new GoogleMapApi(),
      MemoryCollaborator,
      MemoryIntoCollection,
      MemoryTag,
      Collection,
      CollectionShare
    );
    return useCase;
  }
};
