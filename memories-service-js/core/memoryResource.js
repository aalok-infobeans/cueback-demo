/* eslint-disable camelcase */
/* eslint-disable no-await-in-loop */
const { Op } = require('sequelize');
const contextLogger = require('./logger');
const {
  Memory,
  MemoryShare,
  MemoryCollaborator,
  MemoryView,
} = require('../models');
const generalUtils = require('./generalUtils');
const { getCachedData, setDataIntoCache } = require('./redisUtils');
const MemoryStatusType = require('../common/enumerations/MemoryStatusType');
const WhoCanSeeMemory = require('../common/enumerations/WhoCanSeeMemory');
const { mapmemoryIntoCollectionRes } = require('./collectionUtils');
const { mapMediaServiceRes } = require('./mediaUtils');
const { mapPromptResponseData } = require('./promptUtils');
const {
  callUserService,
  callMediaService,
  callPromptService,
} = require('./serviceCallUtils');
const {
  mapResponseData,
  addPreviewImageToMemories,
  filterUserObjectData,
  mapCollaboratorData,
  mapCollaboratorDataForCache,
  addReactionsAndViewsToMemories,
} = require('./memoryUtils');
const {
  encodeSequenceIDToHashID,
  decodeHashIDToSequenceID,
} = require('./hashidUtils');
const {
  getAllRecentMemoryIDs,
  findAndCountAllMemoryIDs,
} = require('../query/rawQuery');
const { commentCountForMemory } = require('./commentUtils');
const AppType = require('../common/enumerations/AppType');
const Platform = require('../common/enumerations/PlatformType');
const FilterType = require('../common/enumerations/FilterType');

const logger = contextLogger.getContext('', {
  file: 'memoryResource.js',
});
const { envData } = require('../config/config');

const {
  CACHE_PREFIX,
  INTERNAL_CALL_USERNAME,
  INTERNAL_CALL_PASSWORD,
  MAX_PROMPT_RESPONSES,
} = envData;

const redisKey = `${CACHE_PREFIX}-Memories`;
const redisKeyForAllRecentMemoryID = `${CACHE_PREFIX}-All-Recent-Memories`;
// const redisKeyForAllTimelineMemoryID = `${CACHE_PREFIX}-All-Timeline-Memories`;
const redisKeyForRecentMemoryID = `${CACHE_PREFIX}-Recent-Memories`;
const redisKeyForTimelineMemoryID = `${CACHE_PREFIX}-Timeline-Memories`;
const redisKeyForMeAndSharedMemoryIDForRecent = `${CACHE_PREFIX}-Me-Shared-Recent-Memories`;
const redisKeyForMeAndSharedMemoryIDForTimeline = `${CACHE_PREFIX}-Me-Shared-Timeline-Memories`;
const redisKeyForOnlySharedMemoryIDForRecent = `${CACHE_PREFIX}-Only-Shared-Memories`;
const redisKeyForOnlySharedMemoryIDForTimeline = `${CACHE_PREFIX}-Only-Shared-Timeline-Memories`;
const redisKeyForUser = `${CACHE_PREFIX}-Users`;
const redisKeyForPublicMemoryIDForRecent = `${CACHE_PREFIX}-Public-Memories`;
const redisKeyForMePublicMemoryIDForRecent = `${CACHE_PREFIX}-Me-Public-Memories`;
const redisKeyForMeFriendsPublicMemoryIDForRecent = `${CACHE_PREFIX}-Me-Friends-Public-Memories`;
const redisKeyForPublicFriendsMemoryIDForRecent = `${CACHE_PREFIX}-Public-Friends-Memories`;
const redisKeyForPrompt = `${CACHE_PREFIX}-Prompts`;

const headersObj = {
  username: INTERNAL_CALL_USERNAME,
  password: INTERNAL_CALL_PASSWORD,
  apptype: AppType.MicroService,
  platform: Platform.Other,
};

async function getAllFriends(userID) {
  try {
    headersObj.userid = userID;
    const headers = headersObj;
    const friends = await callUserService({
      endPoint: '/v1/users/friends/list/',
      headers,
      methodName: 'GET',
    });
    return friends.data;
  } catch (error) {
    this.logger.error('Error occurred in memoryShareWithAllFriends ::');
    this.logger.error(error.stack);
    throw error;
  }
}

async function getRecentMemory(
  userID,
  pageIndex,
  pageSize,
  orderMemoryBy,
  filterBy
) {
  let memoryIdWithPagination = {};
  let rediskey;
  let friendList = [];
  let friends = `''`;
  const publicFilters = [
    FilterType.Public,
    FilterType.MeAndPublic,
    FilterType.MeFriendsAndPublic,
    FilterType.PublicAndFriends,
  ];
  switch (filterBy) {
    case FilterType.MeAndFriends:
      rediskey = redisKeyForMeAndSharedMemoryIDForRecent;
      friendList = await getAllFriends(userID);
      break;
    case FilterType.Friends:
      rediskey = redisKeyForOnlySharedMemoryIDForRecent;
      friendList = await getAllFriends(userID);
      break;
    case FilterType.Public:
      rediskey = redisKeyForPublicMemoryIDForRecent;
      break;
    case FilterType.MeAndPublic:
      rediskey = redisKeyForMePublicMemoryIDForRecent;
      break;
    case FilterType.MeFriendsAndPublic:
      friendList = await getAllFriends(userID);
      rediskey = redisKeyForMeFriendsPublicMemoryIDForRecent;
      break;
    case FilterType.PublicAndFriends:
      friendList = await getAllFriends(userID);
      rediskey = redisKeyForPublicFriendsMemoryIDForRecent;
      break;
    default:
      rediskey = redisKeyForRecentMemoryID;
      break;
  }

  if (friendList && friendList.length) {
    friends = friendList
      .map((friend) => {
        return `'${friend.userID}'`;
      })
      .join(',');
  }

  // SKIP CACHE CHECK IN CASE THE FILTER INCLUDES PUBLIC MEMORIES
  if (!publicFilters.includes(filterBy)) {
    const cachedResult = await getCachedData(`${rediskey}-${userID}`);
    if (cachedResult) {
      const { memoryIds } = cachedResult;
      logger.info(`serving key: ${rediskey}-${userID} from cache`);
      const { limit } = generalUtils.getPagination(pageIndex, pageSize);
      const memoryIDs = generalUtils.getArrayItemsByPaginate(
        memoryIds,
        +pageSize,
        +pageIndex
      );
      const cacheResponse = {
        rows: memoryIDs,
        count: memoryIds.length,
      };

      memoryIdWithPagination = generalUtils.getPagingData(
        cacheResponse,
        pageIndex,
        limit
      );

      return memoryIdWithPagination;
    }
  }

  // GET MEMORY IDS FROM DB IN CASE OF CACHE MISS OR IF THE FILTER INCLUDES PUBLIC
  const { limit, offset } = generalUtils.getPagination(pageIndex, pageSize);
  const reqQueryObj = {
    limit,
    offset,
    status: MemoryStatusType.Publish,
    isDeleted: 0,
    userID,
    orderMemoryBy,
    filterBy,
    friends,
  };
  const response = await findAndCountAllMemoryIDs(reqQueryObj);
  memoryIdWithPagination = generalUtils.getPagingData(
    response,
    pageIndex,
    limit
  );

  return memoryIdWithPagination;
}

async function getUserObject(userID, getUserEndPoint, headers) {
  // get author user object from cache
  const authorObject = await getCachedData(`${redisKeyForUser}-${userID}`);
  if (authorObject && authorObject.data.length) {
    const filterAuthorObj = filterUserObjectData(authorObject.data);
    return filterAuthorObj;
  }
  const userObject = await callUserService({
    endPoint: `${getUserEndPoint}${userID}`,
    headers,
  });
  return userObject;
}

async function getPromptObject(promptID, authorID) {
  const seqPromptID = decodeHashIDToSequenceID(promptID);
  const getPromptEndPoint = '/v1/prompts/';
  headersObj.userid = authorID;
  const headers = headersObj;
  // get author user object from cache
  const promptObject = await getCachedData(
    `${redisKeyForPrompt}-${seqPromptID}`
  );
  if (promptObject) {
    const filterPromptObj = mapPromptResponseData([promptObject.prompt]);
    return filterPromptObj[0];
  }
  const promptResponse = await callPromptService({
    endPoint: `${getPromptEndPoint}${promptID}`,
    headers,
  });

  if (promptResponse && promptResponse.data) {
    const promptObj = mapPromptResponseData(promptResponse.data);
    const [prompt] = promptObj;
    return prompt;
  }
  return {};
}

async function buildMemoryData(memories, userID) {
  let memoryAuthorObj = {};
  const getUserEndPoint = '/v1/users/userbyid/';
  const getMediaEndPoint = '/v1/media/content/';
  // const getPromptEndPoint = '/v1/prompts/';
  for (let i = 0; i < memories.length; i += 1) {
    const memory = memories[i];
    const {
      MemoryShares,
      MemoryWhoElseWasTheres,
      MemoryCollaborators,
      MemoryIntoCollections,
      MemoryTags,
      prompt_id,
      id,
    } = memory;
    try {
      headersObj.userid = userID;
      const headers = headersObj;

      memoryAuthorObj = await getUserObject(
        memory.owner_id,
        getUserEndPoint,
        headers
      );
      [memory.owner_id] = memoryAuthorObj.data || memoryAuthorObj;
      if (MemoryShares && MemoryShares.length) {
        const memorySharesUserIDs = MemoryShares.map(
          (item) => item.user_id
        ).toString();
        const memoryShareUserObj = await callUserService({
          endPoint: `${getUserEndPoint}${memorySharesUserIDs}`,
          headers,
        });
        memory.MemoryShares = memoryShareUserObj.data;
      }

      if (MemoryWhoElseWasTheres && MemoryWhoElseWasTheres.length) {
        const whoElseWasThereUserIDs = MemoryWhoElseWasTheres.map(
          (item) => item.user_id
        ).toString();

        const whoElseWasThereUserObj = await callUserService({
          endPoint: `${getUserEndPoint}${whoElseWasThereUserIDs}`,
          headers,
        });

        memory.MemoryWhoElseWasTheres = whoElseWasThereUserObj.data;
      }

      if (MemoryCollaborators && MemoryCollaborators.length) {
        const memoryCollaboratorsUserIDs = MemoryCollaborators.map(
          (item) => item.user_id
        ).toString();

        const memoryCollaboratorsUserObj = await callUserService({
          endPoint: `${getUserEndPoint}${memoryCollaboratorsUserIDs}`,
          headers,
        });
        const mappedCollaboratorData = mapCollaboratorData(
          memoryCollaboratorsUserObj.data,
          MemoryCollaborators
        );
        memory.MemoryCollaborators = mappedCollaboratorData;
      }

      if (MemoryIntoCollections && MemoryIntoCollections.length) {
        const MemoryIntoCollectionsObj = mapmemoryIntoCollectionRes(
          MemoryIntoCollections
        );

        memory.MemoryIntoCollections = MemoryIntoCollectionsObj;
      }
      if (MemoryTags && MemoryTags.length) {
        const memoryTags = MemoryTags.map((item) => item.tag);
        memory.MemoryTags = memoryTags;
      }

      const mediaResponse = await callMediaService({
        endPoint: `${getMediaEndPoint}${id}`,
        headers,
      });
      if (mediaResponse && mediaResponse.data) {
        const media = mapMediaServiceRes(mediaResponse.data);
        memory.media = media;
      }

      if (prompt_id) {
        const promptID = encodeSequenceIDToHashID(prompt_id);
        const promptObj = await getPromptObject(promptID, userID);
        memory.prompt = promptObj;
      }
      // Get memory comment count
      const memoryCommentCount = await commentCountForMemory(memory.id);
      memory.commentCount = memoryCommentCount;
    } catch (error) {
      logger.error(
        'Error occurred in buildMemoryData during Memory Service call to Prompt Service call::'
      );
      logger.error(error.stack);
      throw error;
    }
  }
}

async function getCollaboratorObject(cachedResult, authorID) {
  const collaboratorObject = [];
  const getUserEndPoint = '/v1/users/userbyid/';
  headersObj.userid = authorID;
  const headers = headersObj;
  const { memoryList } = cachedResult;
  const { collaborators } = memoryList[0];
  if (collaborators && collaborators.length) {
    for (let i = 0; i < collaborators.length; i += 1) {
      const userObj = await getUserObject(
        collaborators[i].userID,
        getUserEndPoint,
        headers
      );
      collaboratorObject.push(userObj[0] || userObj.data[0]);
    }
  }
  const mappedCollaboratorData = mapCollaboratorDataForCache(
    collaboratorObject,
    collaborators
  );
  return mappedCollaboratorData;
}

async function getSelectedFriendObject(cachedResult, authorID) {
  const friendsObject = [];
  const getUserEndPoint = '/v1/users/userbyid/';
  headersObj.userid = authorID;
  const headers = headersObj;
  const { memoryList } = cachedResult;
  const { selectedFriends } = memoryList[0];
  if (selectedFriends && selectedFriends.length) {
    for (let i = 0; i < selectedFriends.length; i += 1) {
      const userObj = await getUserObject(
        selectedFriends[i].userID,
        getUserEndPoint,
        headers
      );
      friendsObject.push(userObj[0] || userObj.data[0]);
    }
  }
  return friendsObject;
}

async function getMemoryAuthorObject(memoryList, authorID) {
  const getUserEndPoint = '/v1/users/userbyid/';
  headersObj.userid = authorID;
  const headers = headersObj;
  const memory = memoryList.memoryList;
  const memoryAuthorID = memory.map((item) => item.author.userID);
  // get author user object from cache
  const authorObject = await getCachedData(
    `${redisKeyForUser}-${memoryAuthorID[0]}`
  );
  if (authorObject && authorObject.data.length) {
    const filterAuthorObj = filterUserObjectData(authorObject.data);
    return filterAuthorObj[0];
  }
  const userObject = await callUserService({
    endPoint: `${getUserEndPoint}${memoryAuthorID[0]}`,
    headers,
  });
  return userObject.data[0] || userObject;
}

async function findAll(reqArguments) {
  const {
    predicate,
    orderMemoryBy,
    pageIndex,
    pageSize,
    include,
    authorID,
    memoryID,
  } = reqArguments;
  try {
    let msgCode = 'DATA_SUCCESS';
    let memoryList;
    // const keyArguments = { predicate, orderMemoryBy, pageIndex, pageSize };

    const key = memoryID;
    // if the passed memory ID is found in cache then return the memory from cache
    if (memoryID) {
      const cachedResult = await getCachedData(
        `${redisKey}-${authorID}-${key}`
      );
      if (cachedResult) {
        logger.info(`serving key: ${redisKey}-${authorID}-${key} from cache`);
        memoryList = cachedResult;
        const memoryAuthorObj = await getMemoryAuthorObject(
          memoryList,
          authorID
        );
        const selectedFriendObj = await getSelectedFriendObject(
          cachedResult,
          authorID
        );
        const collaboratorObj = await getCollaboratorObject(
          cachedResult,
          authorID
        );
        const { promptID } = memoryList.memoryList[0];
        if (promptID) {
          const promptObj = await getPromptObject(promptID, authorID);
          memoryList.memoryList[0].prompt = promptObj;
        }

        memoryList.memoryList[0].author = memoryAuthorObj;
        memoryList.memoryList[0].selectedFriends = selectedFriendObj;
        memoryList.memoryList[0].collaborators = collaboratorObj;
        // Get memory comment count
        const memoryCommentCount = await commentCountForMemory(key);
        memoryList.memoryList[0].commentCount = memoryCommentCount;

        const memoryContent = await addPreviewImageToMemories(
          cachedResult.memoryList
        );

        await addReactionsAndViewsToMemories(memoryContent, authorID);

        return {
          memoryList: memoryContent,
          memories: cachedResult.memories,
          msgCode,
        };
      }
    }

    // if not found in cache then get the memory from database
    let { limit, offset } = generalUtils.getPagination(pageIndex, pageSize);
    if (memoryID) {
      limit = null;
      offset = null;
    }
    const response = await Memory.findAndCountAll({
      limit,
      offset,
      ...predicate,
      include,
      distinct: true,
      attributes: { exclude: [] },
      order: [[`${orderMemoryBy}`, 'DESC']],
      subQuery: false,
    });

    const memories = generalUtils.getPagingData(response, pageIndex, limit);
    await buildMemoryData(memories.dataItems, authorID);
    memoryList = mapResponseData(memories.dataItems);
    const memoryContent = await addPreviewImageToMemories(memoryList);
    await addReactionsAndViewsToMemories(memoryContent, authorID);
    if (memoryList && memoryList.length) {
      // authorID is the logged in user and userID is the ID of the shared memory author
      if (
        memoryID &&
        memoryList[0].author &&
        memoryList[0].author.userID &&
        authorID === memoryList[0].author.userID
      ) {
        await setDataIntoCache(`${redisKey}-${authorID}-${key}`, {
          memoryList,
          memories,
        });
      }
    } else if (memoryID && memoryList.length == 0) {
      msgCode = 'NOT_FOUND';
    } else {
      msgCode = 'DATA_SUCCESS';
    }
    // logger.info(`Get Memories :: ${JSON.stringify(memories)}`);

    return { memoryList: memoryContent, memories, msgCode };
  } catch (error) {
    logger.error('Error occurred in findAll GetMemoriesUseCase ::');
    logger.error(error.stack);
    throw error;
  }
}

async function getRecentCachedMemoryList(parameterObj) {
  const { memoryIds, include, headers, authorID, orderMemoryBy } = parameterObj;
  let cachedResult;
  const msgCode = 'DATA_SUCCESS';
  const memoryList = [];
  for (let i = 0; i < memoryIds.length; i += 1) {
    const key = memoryIds[i];
    cachedResult = await getCachedData(`${redisKey}-${authorID}-${key}`);
    if (cachedResult) {
      logger.info(`serving key: ${redisKey}-${authorID}-${key} from cache`);
      const memoryAuthorObj = await getMemoryAuthorObject(
        cachedResult,
        authorID
      );
      cachedResult.memoryList[0].author = memoryAuthorObj;
      const selectedFriendObj = await getSelectedFriendObject(
        cachedResult,
        authorID
      );
      const collaboratorObj = await getCollaboratorObject(
        cachedResult,
        authorID
      );
      const { promptID } = cachedResult.memoryList[0];
      if (promptID) {
        const promptObj = await getPromptObject(promptID, authorID);
        cachedResult.memoryList[0].prompt = promptObj;
      }
      cachedResult.memoryList[0].selectedFriends = selectedFriendObj;
      cachedResult.memoryList[0].collaborators = collaboratorObj;
      // Get memory comment count
      const memoryCommentCount = await commentCountForMemory(key);
      cachedResult.memoryList[0].commentCount = memoryCommentCount;
      const memoryContent = await addPreviewImageToMemories(
        cachedResult.memoryList
      );

      memoryList.push(memoryContent[0]);
    } else {
      const memoryID = key;
      const result = await findAll({
        predicate: { where: { id: memoryID } },
        orderMemoryBy,
        pageIndex: 0,
        pageSize: 0,
        include,
        headers,
        authorID,
        memoryID,
      });
      const memoryContent = await addPreviewImageToMemories(result.memoryList);
      memoryList.push(memoryContent[0]);
    }
  }
  await addReactionsAndViewsToMemories(memoryList, authorID);
  return {
    memoryList,
    memories: {},
    msgCode,
  };
}

async function getTimelineMemory(parameterObj) {
  const { include, headers, authorID, orderMemoryBy, filterBy } = parameterObj;
  let cachedResult;
  const msgCode = 'DATA_SUCCESS';
  const memoryList = [];
  let memoryIdsList = {};
  let predicate = {
    where: {
      status: MemoryStatusType.Publish,
      is_deleted: false,
      [Op.or]: [
        { '$Memory.owner_id$': authorID },
        {
          [Op.and]: [
            { '$MemoryCollaborators.user_id$': authorID },
            { '$MemoryCollaborators.join_status$': true },
          ],
        },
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
        order: [[orderMemoryBy, 'DESC']],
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
    });
  }
  const memoryIds = memoryIdsList.map((item) => {
    return item.id || item;
  });
  // return memoryIds;
  for (let i = 0; i < memoryIds.length; i += 1) {
    const key = memoryIds[i];
    cachedResult = await getCachedData(`${redisKey}-${authorID}-${key}`);
    if (cachedResult) {
      logger.info(`serving key: ${redisKey}-${authorID}-${key} from cache`);
      const memoryAuthorObj = await getMemoryAuthorObject(
        cachedResult,
        authorID
      );
      cachedResult.memoryList[0].author = memoryAuthorObj;
      const selectedFriendObj = await getSelectedFriendObject(
        cachedResult,
        authorID
      );
      const collaboratorObj = await getCollaboratorObject(
        cachedResult,
        authorID
      );
      const { promptID } = cachedResult.memoryList[0];
      if (promptID) {
        const promptObj = await getPromptObject(promptID, authorID);
        cachedResult.memoryList[0].prompt = promptObj;
      }
      cachedResult.memoryList[0].selectedFriends = selectedFriendObj;
      cachedResult.memoryList[0].collaborators = collaboratorObj;
      // Get memory comment count
      const memoryCommentCount = await commentCountForMemory(key);
      cachedResult.memoryList[0].commentCount = memoryCommentCount;
      const memoryContent = await addPreviewImageToMemories(
        cachedResult.memoryList
      );
      memoryList.push(memoryContent[0]);
    } else {
      const memoryID = key;
      const result = await findAll({
        predicate: { where: { id: memoryID } },
        orderMemoryBy,
        pageIndex: 0,
        pageSize: 0,
        include,
        headers,
        authorID,
        memoryID,
      });
      memoryList.push(result.memoryList[0]);
    }
  }
  return {
    memoryList,
    memories: {},
    msgCode,
  };
}

async function getAllRecentMemory(userID, pageIndex, pageSize, orderMemoryBy) {
  let memoryIdWithPagination = {};
  const cachedResult = await getCachedData(
    `${redisKeyForAllRecentMemoryID}-${userID}`
  );
  if (cachedResult) {
    const { memoryIds } = cachedResult;
    logger.info(
      `serving key: ${redisKeyForAllRecentMemoryID}-${userID} from cache`
    );
    const { limit } = generalUtils.getPagination(pageIndex, pageSize);
    const memoryIDs = generalUtils.getArrayItemsByPaginate(
      memoryIds,
      +pageSize,
      +pageIndex
    );
    const cacheResponse = {
      rows: memoryIDs,
      count: memoryIds.length,
    };

    memoryIdWithPagination = generalUtils.getPagingData(
      cacheResponse,
      pageIndex,
      limit
    );
  } else {
    // There is bug in sequelize using limit with and syntax like '$MemoryShares.user_id$' https://github.com/sequelize/sequelize/issues/12971
    // So added workaound for pagination to work correctly.

    const { limit } = generalUtils.getPagination(pageIndex, pageSize);
    const argumentsObj = {
      userID,
      whoCanSee: WhoCanSeeMemory.Public,
      status: MemoryStatusType.Publish,
      isDeleted: false,
      orderMemoryBy,
    };
    const response = await getAllRecentMemoryIDs(argumentsObj);
    const memoryIds = response.map((item) => {
      return item.id;
    });
    const memoryIDsByLimit = generalUtils.getArrayItemsByPaginate(
      memoryIds,
      +limit,
      +pageIndex
    );
    const resultDataSet = {
      rows: memoryIDsByLimit,
      count: memoryIds.length,
    };
    memoryIdWithPagination = generalUtils.getPagingData(
      resultDataSet,
      pageIndex,
      limit
    );
  }

  return memoryIdWithPagination;
}

// returns all public memories for a prompt id, irrespective of the user
async function getAllPromptResponseMemories(promptId, orderBy) {
  const response = await Memory.findAndCountAll({
    where: {
      prompt_id: promptId,
      status: MemoryStatusType.Publish,
      is_deleted: false,
      whocansee: WhoCanSeeMemory.Public,
    },
    distinct: true,
    attributes: { exclude: [] },
    order: [[`${orderBy}`, 'DESC']],
    limit: +MAX_PROMPT_RESPONSES,
  });

  if (response.count > 0) {
    const transformedResponse = await Promise.all(
      response.rows.map(async (memory) => ({
        memoryId: encodeSequenceIDToHashID(memory.id),
        title: memory.subject,
        body: addPreviewImageToMemories(JSON.parse(memory.description)),
        memoryDate: memory.date,
        createdAt: memory.created_at,
      }))
    );

    return transformedResponse;
  }

  return [];
}

async function updateMemoryViewCount(memoryID, userID) {
  // first check if the userID is author of the memory
  // if yes, then do not update the view count
  const memory = await Memory.findOne({
    where: {
      id: memoryID,
    },
  });
  if (memory.owner_id === userID) return;

  // if the user is not the author of the memory, then update the view count
  // first check if the view entry in memory_view table already exists for the memory_id and user_id
  // if the entry exists, check if the timestamp is older than 24 hours.
  // if yes, then insert a new entry in memory_view table with current timestamp
  // if no, then do not insert a new entry
  const date24HoursAgo = new Date(new Date() - 24 * 60 * 60 * 1000);
  const memoryView = await MemoryView.findOne({
    where: {
      memory_id: memoryID,
      user_id: userID,
      created_at: {
        [Op.gt]: date24HoursAgo,
      },
    },
  });

  if (!memoryView) {
    await MemoryView.create({
      memory_id: memoryID,
      user_id: userID,
      count: 1,
    });
  }
}

module.exports = {
  getTimelineMemory,
  getRecentMemory,
  getRecentCachedMemoryList,
  findAll,
  buildMemoryData,
  getAllRecentMemory,
  getAllPromptResponseMemories,
  getAllFriends,
  updateMemoryViewCount,
};
