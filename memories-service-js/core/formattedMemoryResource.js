/* eslint-disable no-await-in-loop */
/* eslint-disable prefer-const */
/* eslint-disable camelcase */
const { Op } = require('sequelize');
const contextLogger = require('./logger');
const { Memory, MemoryShare, MemoryCollaborator } = require('../models');
const { getCachedData, setDataIntoCache } = require('./redisUtils');
const MemoryStatusType = require('../common/enumerations/MemoryStatusType');
const WhoCanSeeMemory = require('../common/enumerations/WhoCanSeeMemory');
const { mapmemoryIntoCollectionRes } = require('./collectionUtils');
const { callUserService, callPromptService } = require('./serviceCallUtils');
const {
  mapResponseData,
  addPreviewImageToMemories,
  mapCollaboratorData,
  mapCollaboratorDataForCache,
  filterUserObjectData,
} = require('./memoryUtils');
const { formatMemoriesInColumns } = require('./timelineMemoryFormatter');
const {
  encodeSequenceIDToHashID,
  decodeHashIDToSequenceIDNumber,
  decodeHashIDToSequenceID,
} = require('./hashidUtils');
const { commentCountForMultipleMemories } = require('./commentUtils');
const AppType = require('../common/enumerations/AppType');
const Platform = require('../common/enumerations/PlatformType');
const FilterType = require('../common/enumerations/FilterType');

const logger = contextLogger.getContext('', {
  file: 'timelineMemoryResource.js',
});
const { envData } = require('../config/config');
const { mapPromptResponseData } = require('./promptUtils');

const getUserEndPoint = '/v1/users/userbyid/';
const getPromptEndPoint = '/v1/prompts/';
const { CACHE_PREFIX, INTERNAL_CALL_USERNAME, INTERNAL_CALL_PASSWORD } =
  envData;

const redisKey = `${CACHE_PREFIX}-Memories`;
const redisKeyForTimelineMemoryID = `${CACHE_PREFIX}-Timeline-Memories`;
const redisKeyForMeAndSharedMemoryIDForTimeline = `${CACHE_PREFIX}-Me-Shared-Timeline-Memories`;
const redisKeyForOnlySharedMemoryIDForTimeline = `${CACHE_PREFIX}-Only-Shared-Timeline-Memories`;
const redisKeyForPublicMemoryIDForTimeline = `${CACHE_PREFIX}-Public-Timeline-Memories`;
const redisKeyForMePublicMemoryIDForTimeline = `${CACHE_PREFIX}-Me-Public-Timeline-Memories`;
const redisKeyForMeFriendsPublicMemoryIDForTimeline = `${CACHE_PREFIX}-Me-Friends-Public-Timeline-Memories`;
const redisKeyForPublicFriendsIDForTimeline = `${CACHE_PREFIX}-Public-Friends-Timeline-Memories`;
const redisKeyForUser = `${CACHE_PREFIX}-Users`;
const redisKeyForPrompt = `${CACHE_PREFIX}-Prompts`;
const redisKeyForCues = `${CACHE_PREFIX}-Cues`;

const headersObj = {
  username: INTERNAL_CALL_USERNAME,
  password: INTERNAL_CALL_PASSWORD,
  apptype: AppType.MicroService,
  platform: Platform.Other,
};

async function getMemoryIdsFromCacheOrDB(orderMemoryBy, filterBy, authorID) {
  let memoryIdsList = {};
  let cachedResult;
  let predicate = {
    where: {
      owner_id: authorID,
      status: MemoryStatusType.Publish,
      is_deleted: false,
    },
    order: [[orderMemoryBy, 'ASC']],
  };
  let rediskey;
  switch (filterBy) {
    case FilterType.MeAndFriends:
      rediskey = redisKeyForMeAndSharedMemoryIDForTimeline;
      predicate = {
        where: {
          status: MemoryStatusType.Publish,
          is_deleted: false,
          [Op.or]: [
            { '$MemoryShares.user_id$': authorID },
            { '$Memory.owner_id$': authorID },
          ],
        },
        include: [
          {
            model: MemoryShare,
            attributes: [],
          },
        ],
        order: [[orderMemoryBy, 'ASC  ']],
        group: 'id',
      };
      break;
    case FilterType.Friends:
      rediskey = redisKeyForOnlySharedMemoryIDForTimeline;
      predicate = {
        where: {
          status: MemoryStatusType.Publish,
          is_deleted: false,
          '$MemoryShares.user_id$': authorID,
        },
        include: [
          {
            model: MemoryShare,
            attributes: [],
          },
        ],
        order: [[orderMemoryBy, 'DESC']],
        group: 'id',
      };
      break;
    case FilterType.Public:
      rediskey = redisKeyForPublicMemoryIDForTimeline;
      predicate = {
        where: {
          status: MemoryStatusType.Publish,
          is_deleted: false,
          owner_id: { [Op.ne]: authorID },
          whocansee: WhoCanSeeMemory.Public,
        },

        order: [[orderMemoryBy, 'DESC']],
        group: 'id',
      };
      break;
    case FilterType.MeAndPublic:
      rediskey = redisKeyForMePublicMemoryIDForTimeline;
      predicate = {
        where: {
          status: MemoryStatusType.Publish,
          is_deleted: false,
          [Op.or]: [
            { '$Memory.owner_id$': authorID },
            { '$MemoryCollaborators.user_id$': authorID },
            { '$Memory.whocansee$': WhoCanSeeMemory.Public },
          ],
        },
        include: [
          {
            model: MemoryCollaborator,
            attributes: [],
          },
        ],
        order: [[orderMemoryBy, 'DESC']],
        group: 'id',
      };
      break;
    case FilterType.MeFriendsAndPublic:
      rediskey = redisKeyForMeFriendsPublicMemoryIDForTimeline;
      predicate = {
        where: {
          status: MemoryStatusType.Publish,
          is_deleted: false,
          [Op.or]: [
            { '$Memory.owner_id$': authorID },
            { '$MemoryShares.user_id$': authorID },
            { '$Memory.whocansee$': WhoCanSeeMemory.Public },
            { '$MemoryCollaborators.user_id$': authorID },
          ],
        },
        include: [
          {
            model: MemoryShare,
            attributes: [],
          },
          {
            model: MemoryCollaborator,
            attributes: [],
          },
        ],
        order: [[orderMemoryBy, 'DESC']],
        group: 'id',
      };
      break;
    case FilterType.PublicAndFriends:
      rediskey = redisKeyForPublicFriendsIDForTimeline;
      predicate = {
        where: {
          status: MemoryStatusType.Publish,
          is_deleted: false,
          [Op.or]: [
            { '$MemoryShares.user_id$': authorID },
            { '$Memory.whocansee$': WhoCanSeeMemory.Public },
          ],
        },
        include: [
          {
            model: MemoryShare,
            attributes: [],
          },
        ],
        order: [[orderMemoryBy, 'DESC']],
        group: 'id',
      };
      break;
    default:
      rediskey = redisKeyForTimelineMemoryID;
      break;
  }
  cachedResult = await getCachedData(`${rediskey}-${authorID}`);

  if (cachedResult) {
    const { memoryIds } = cachedResult;
    memoryIdsList = memoryIds;
    logger.info(`serving key: ${rediskey}-${authorID} from cache`);
  } else {
    memoryIdsList = await Memory.findAll({
      ...predicate,
      attributes: ['id'],
      raw: true,
      distinct: true,
      // limit: 20,
    });
  }

  const memoryIds = memoryIdsList.map((item) => {
    return item.id || item;
  });
  return memoryIds;
}

async function getMemoriesMapFromMemoryIds(
  memoryIds,
  include,
  authorID,
  orderMemoryBy
) {
  let cachedResult;
  const memoriesMap = new Map();
  let nonCachedIds = [];
  for (let i = 0; i < memoryIds.length; i += 1) {
    const key = memoryIds[i];
    cachedResult = await getCachedData(`${redisKey}-${authorID}-${key}`);
    if (cachedResult) {
      memoriesMap.set(key, {
        memory: cachedResult.memoryList[0],
        fromCache: true,
      });
    } else {
      nonCachedIds.push(key);
    }
  }
  if (nonCachedIds.length > 0) {
    const memories = await Memory.findAll({
      where: {
        id: nonCachedIds,
      },
      include,
      order: [[orderMemoryBy, 'ASC']],
    });
    memories.forEach((memory) => {
      memoriesMap.set(memory.id, {
        memory: memory.dataValues,
        fromCache: false,
      });
    });
  }

  return memoriesMap;
}

async function fillUserDataInMemoryDetailsMap(
  memoryDetailsMapFromMemoryIds,
  authorID
) {
  // get all userIDs from memoryDetailsMapFromMemoryIds
  const userIDs = new Set();
  userIDs.add(authorID);
  memoryDetailsMapFromMemoryIds.forEach((value, key) => {
    const { memory, fromCache } = value;
    if (fromCache) {
      if (memory.selectedFriends && memory.selectedFriends.length > 0) {
        memory.selectedFriends.forEach((selectedFriend) =>
          userIDs.add(selectedFriend.userID)
        );
      }
      if (memory.collaborators && memory.collaborators.length > 0) {
        memory.collaborators.forEach((collaborator) =>
          userIDs.add(collaborator.userID)
        );
      }
    } else {
      if (memory.MemoryShares && memory.MemoryShares.length > 0) {
        memory.MemoryShares.forEach((memoryShare) =>
          userIDs.add(memoryShare.user_id)
        );
      }
      if (
        memory.MemoryWhoElseWasTheres &&
        memory.MemoryWhoElseWasTheres.length > 0
      ) {
        memory.MemoryWhoElseWasTheres.forEach((MemoryWhoElseWasTheres) =>
          userIDs.add(MemoryWhoElseWasTheres.user_id)
        );
      }
      if (memory.MemoryCollaborators && memory.MemoryCollaborators.length > 0) {
        memory.MemoryCollaborators.forEach((collaborator) =>
          userIDs.add(collaborator.user_id)
        );
      }
    }
  });

  const userIDsArray = Array.from(userIDs);
  const userResponseMap = new Map();
  const usersToFetchFromUserService = [];

  // Check each user ID in the cache
  await Promise.all(
    userIDsArray.map(async (userID) => {
      const cacheKey = `${redisKeyForUser}-${userID}`;
      const cachedUser = await getCachedData(cacheKey);

      if (cachedUser && cachedUser.data.length) {
        // User found in cache, add to map
        userResponseMap.set(userID, filterUserObjectData(cachedUser.data)[0]);
      } else {
        // User not found in cache, add to list to fetch from service
        usersToFetchFromUserService.push(userID);
      }
    })
  );

  // Fetch missing users from user service if needed
  if (usersToFetchFromUserService.length > 0) {
    headersObj.userId = authorID;
    const userResponse = await callUserService({
      endPoint: `${getUserEndPoint}${usersToFetchFromUserService.join(',')}`,
      headers: headersObj,
    });

    // Add users from service response to the map
    userResponse.data.forEach((user) => {
      userResponseMap.set(user.userID, user);
    });
  }

  // loop over the memoryDetailsMapFromMemoryIds and fill the user data
  memoryDetailsMapFromMemoryIds.forEach((value) => {
    const { memory, fromCache } = value;

    if (fromCache) {
      if (memory.selectedFriends && memory.selectedFriends.length > 0) {
        memory.selectedFriends = memory.selectedFriends.map(
          (selectedFriend) => {
            return userResponseMap.get(selectedFriend.userID);
          }
        );
      }
      if (memory.collaborators && memory.collaborators.length > 0) {
        const collaboratorsObj = memory.collaborators.map((collaborator) => {
          return userResponseMap.get(collaborator.userID);
        });
        const mappedCollaboratorData = mapCollaboratorDataForCache(
          collaboratorsObj,
          memory.collaborators
        );
        memory.collaborators = mappedCollaboratorData;
      }
    } else {
      // mapResponseData method maps "owner_id" object to "author" object
      // assinging the object on owner_id to keep using the old code
      memory.owner_id = userResponseMap.get(memory.owner_id);
      const { MemoryShares, MemoryWhoElseWasTheres, MemoryCollaborators } =
        memory;

      // Process MemoryShares
      if (MemoryShares && MemoryShares.length > 0) {
        memory.MemoryShares = MemoryShares.map(({ user_id }) =>
          userResponseMap.get(user_id)
        );
      }

      // Process MemoryWhoElseWasTheres
      if (MemoryWhoElseWasTheres && MemoryWhoElseWasTheres.length > 0) {
        memory.MemoryWhoElseWasTheres = MemoryWhoElseWasTheres.map(
          ({ user_id }) => userResponseMap.get(user_id)
        );
      }

      // Process MemoryCollaborators
      if (MemoryCollaborators && MemoryCollaborators.length > 0) {
        const memoryCollaboratorsUserObj = MemoryCollaborators.map(
          ({ user_id }) => userResponseMap.get(user_id)
        );
        memory.MemoryCollaborators = mapCollaboratorData(
          memoryCollaboratorsUserObj,
          MemoryCollaborators
        );
      }
    }
  });

  return memoryDetailsMapFromMemoryIds;
}

async function fillCollectionsDataInMemoryDetailsMap(memoryDetailsMap) {
  memoryDetailsMap.forEach((value) => {
    const { memory, fromCache } = value;
    if (!fromCache) {
      const { MemoryIntoCollections } = memory;
      if (MemoryIntoCollections && MemoryIntoCollections.length > 0) {
        memory.MemoryIntoCollections = mapmemoryIntoCollectionRes(
          MemoryIntoCollections
        );
      }
    }
  });

  return memoryDetailsMap;
}

async function fillTagsInMemoryDetailsMap(memoryDetailsMap) {
  memoryDetailsMap.forEach((value) => {
    const { memory, fromCache } = value;
    if (!fromCache) {
      const { MemoryTags } = memory;
      if (MemoryTags && MemoryTags.length > 0) {
        memory.MemoryTags = MemoryTags.map((tag) => tag.tag);
      }
    }
  });

  return memoryDetailsMap;
}

async function fillPromptDataInMemoryDetailsMap(memoryDetailsMap, authorID) {
  const promptIds = new Set();
  memoryDetailsMap.forEach(async (value) => {
    const { memory, fromCache } = value;
    if (!fromCache) {
      const { prompt_id } = memory;
      if (prompt_id) {
        promptIds.add(encodeSequenceIDToHashID(prompt_id));
      }
    } else {
      const { promptID } = memory;
      promptIds.add(promptID);
    }
  });
  if (promptIds.size === 0) {
    return memoryDetailsMap;
  }

  const promptIdsArray = Array.from(promptIds);
  const promptResponseMap = new Map();
  const promptsToFetchFromPromptService = [];

  await Promise.all(
    promptIdsArray.map(async (promptID) => {
      const decodedPromptID = decodeHashIDToSequenceIDNumber(promptID);
      const cacheKey = `${redisKeyForPrompt}-${decodedPromptID}`;
      const cachedPrompt = await getCachedData(cacheKey);
      if (cachedPrompt) {
        const promptObject = mapPromptResponseData([cachedPrompt.prompt]);
        promptResponseMap.set(decodedPromptID, promptObject[0]);
      } else {
        promptsToFetchFromPromptService.push(promptID);
      }
    })
  );

  if (promptsToFetchFromPromptService.length > 0) {
    // call prompt service for collected promptIds to get the data.
    headersObj.userId = authorID;
    const promptResponse = await callPromptService({
      endPoint: `${getPromptEndPoint}${promptsToFetchFromPromptService.join(
        ','
      )}`,
      headers: headersObj,
    });
    if (promptResponse && promptResponse.data) {
      // make a map of prompt ID vs prompt data
      if (promptResponse.data.length > 1) {
        promptResponse.data.forEach((prompt) => {
          promptResponseMap.set(
            decodeHashIDToSequenceIDNumber(prompt.promptID),
            prompt
          );
        });
      } else {
        promptResponseMap.set(
          decodeHashIDToSequenceIDNumber(promptResponse.data.promptID),
          promptResponse.data
        );
      }
    }
  }
  memoryDetailsMap.forEach((value) => {
    const { memory, fromCache } = value;
    if (!fromCache) {
      const { prompt_id } = memory;
      if (prompt_id) {
        memory.prompt = promptResponseMap.get(prompt_id);
      }
    }
  });
  return memoryDetailsMap;
}

async function addCommentCountsToMemoryMap(memoryDetailsMap) {
  // get all keys from memoryDetailsMap
  const memoryIds = Array.from(memoryDetailsMap.keys());
  const commentCounts = await commentCountForMultipleMemories(memoryIds);
  memoryDetailsMap.forEach((value) => {
    const { memory, fromCache } = value;
    if (fromCache) {
      memory.commentCount =
        commentCounts[decodeHashIDToSequenceIDNumber(memory.memoryID)] || 0;
    } else {
      memory.commentCount = commentCounts[memory.id] || 0;
    }
  });
  return memoryDetailsMap;
}

function setDbMemoriesIntoCache(mappedMemories, authorID) {
  mappedMemories.forEach((memory) => {
    const { memoryID } = memory;
    if (
      memoryID &&
      memory.author &&
      memory.author.userID &&
      memory.author.userID === authorID
    ) {
      const key = decodeHashIDToSequenceIDNumber(memoryID);
      setDataIntoCache(`${redisKey}-${authorID}-${key}`, {
        memoryList: [memory],
      })
        .then(() => {
          logger.info(
            `successfully set memory in cache for key ${redisKey}-${authorID}-${key}`
          );
        })
        .catch((err) => {
          logger.error(
            `error while setting memory in cache for ${redisKey}-${authorID}-${key}`,
            err
          );
        });
    }
  });
}

async function getFormattedTimelineMemory(parameterObj) {
  const {
    include,
    headers,
    authorID,
    orderMemoryBy,
    filterBy,
    loggedInUser,
    interval,
  } = parameterObj;

  const msgCode = 'DATA_SUCCESS';
  const getMemoryIdsFromCacheOrDBStartTime = performance.now();
  const memoryIds = await getMemoryIdsFromCacheOrDB(
    orderMemoryBy,
    filterBy,
    authorID
  );
  const getMemoryIdsFromCacheOrDBEndTime = performance.now();

  const getMemoriesMapFromMemoryIdsStartTime = performance.now();
  let memoryDetailsMapFromMemoryIds = await getMemoriesMapFromMemoryIds(
    memoryIds,
    include,
    authorID,
    orderMemoryBy
  );
  const getMemoriesMapFromMemoryIdsEndTime = performance.now();

  const fillUserDataInMemoryDetailsMapStartTime = performance.now();
  memoryDetailsMapFromMemoryIds = await fillUserDataInMemoryDetailsMap(
    memoryDetailsMapFromMemoryIds,
    authorID
  );
  const fillUserDataInMemoryDetailsMapEndTime = performance.now();

  // fill MemoryIntoCollections
  const fillCollectionsDataInMemoryDetailsMapStartTime = performance.now();
  memoryDetailsMapFromMemoryIds = await fillCollectionsDataInMemoryDetailsMap(
    memoryDetailsMapFromMemoryIds,
    authorID
  );
  const fillCollectionsDataInMemoryDetailsMapEndTime = performance.now();

  // fill tags
  const fillTagsInMemoryDetailsMapStartTime = performance.now();
  memoryDetailsMapFromMemoryIds = await fillTagsInMemoryDetailsMap(
    memoryDetailsMapFromMemoryIds,
    authorID
  );
  const fillTagsInMemoryDetailsMapEndTime = performance.now();

  // fill promptData
  const fillPromptDataInMemoryDetailsMapStartTime = performance.now();
  memoryDetailsMapFromMemoryIds = await fillPromptDataInMemoryDetailsMap(
    memoryDetailsMapFromMemoryIds,
    authorID
  );
  const fillPromptDataInMemoryDetailsMapEndTime = performance.now();

  // fill commentCount
  const addCommentCountsToMemoryMapStartTime = performance.now();
  memoryDetailsMapFromMemoryIds = await addCommentCountsToMemoryMap(
    memoryDetailsMapFromMemoryIds
  );
  const addCommentCountsToMemoryMapEndTime = performance.now();

  // split the memoriesDetailsMap into two arrays, one for cache and one for db
  const splitMemoryDetailsMapStartTime = performance.now();
  const memoriesFromCache = [];
  const memoriesFromDB = [];
  memoryDetailsMapFromMemoryIds.forEach((value) => {
    const { memory, fromCache } = value;
    if (fromCache) {
      memoriesFromCache.push(memory);
    } else {
      memoriesFromDB.push(memory);
    }
  });
  const splitMemoryDetailsMapEndTime = performance.now();

  // map the memoriesFromDB to get the response data
  // and set the mappedMemories into cache
  const mapResponseDataStartTime = performance.now();
  const mappedMemories = await mapResponseData(memoriesFromDB);
  setDbMemoriesIntoCache(mappedMemories, authorID);
  const mapResponseDataEndTime = performance.now();

  // combine the memoriesFromCache and mappedMemories and return the response
  const allMemories = [...mappedMemories, ...memoriesFromCache];
  const fillUserDataInMemoryListStartTime = performance.now();
  const memoryList = await addPreviewImageToMemories(allMemories);
  const cues = await getCachedData(redisKeyForCues);

  const fillUserDataInMemoryListEndTime = performance.now();

  logger.info(
    `--------------- Performance Report for ${authorID} Starts ---------------`
  );
  logger.info(
    `getMemoryIdsFromCacheOrDB took ${
      getMemoryIdsFromCacheOrDBEndTime - getMemoryIdsFromCacheOrDBStartTime
    } milliseconds`
  );
  logger.info(
    `getMemoriesMapFromMemoryIds took ${
      getMemoriesMapFromMemoryIdsEndTime - getMemoriesMapFromMemoryIdsStartTime
    } milliseconds`
  );
  logger.info(
    `fillUserDataInMemoryDetailsMap took ${
      fillUserDataInMemoryDetailsMapEndTime -
      fillUserDataInMemoryDetailsMapStartTime
    } milliseconds`
  );
  logger.info(
    `fillCollectionsDataInMemoryDetailsMap took ${
      fillCollectionsDataInMemoryDetailsMapEndTime -
      fillCollectionsDataInMemoryDetailsMapStartTime
    } milliseconds`
  );
  logger.info(
    `fillTagsInMemoryDetailsMap took ${
      fillTagsInMemoryDetailsMapEndTime - fillTagsInMemoryDetailsMapStartTime
    } milliseconds`
  );
  logger.info(
    `fillPromptDataInMemoryDetailsMap took ${
      fillPromptDataInMemoryDetailsMapEndTime -
      fillPromptDataInMemoryDetailsMapStartTime
    } milliseconds`
  );
  logger.info(
    `addCommentCountsToMemoryMap took ${
      addCommentCountsToMemoryMapEndTime - addCommentCountsToMemoryMapStartTime
    } milliseconds`
  );
  logger.info(
    `splitMemoryDetailsMap took ${
      splitMemoryDetailsMapEndTime - splitMemoryDetailsMapStartTime
    } milliseconds`
  );
  logger.info(
    `mapResponseData took ${
      mapResponseDataEndTime - mapResponseDataStartTime
    } milliseconds`
  );
  logger.info(
    `fillUserDataInMemoryList took ${
      fillUserDataInMemoryListEndTime - fillUserDataInMemoryListStartTime
    } milliseconds`
  );
  logger.info(
    `--------------- Performance Report for ${authorID} End ---------------`
  );
  const formattedMemories = formatMemoriesInColumns(
    memoryList,
    interval,
    loggedInUser['custom:birthyear'],
    cues
  );
  return formattedMemories;
}

module.exports = { getFormattedTimelineMemory };
