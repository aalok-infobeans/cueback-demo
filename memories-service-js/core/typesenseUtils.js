/* eslint-disable no-await-in-loop */
/* eslint-disable guard-for-in */
/* eslint-disable no-restricted-syntax */
/* eslint-disable camelcase */
const moment = require('moment');
const {
  encodeSequenceIDToHashID,
  decodeHashIDToSequenceIDNumber,
} = require('./hashidUtils');
const { MemoryIntoCollection } = require('../models');
const {
  callTypesenseExternalService,
  callUserService,
} = require('./serviceCallUtils');
const {
  extractParagraph,
  getImageUrlsFromMemoryContent,
} = require('./memoryUtils');
const typesenseClient = require('../services/typesense/typesenseClient');
const TypesenseCollection = require('../common/enumerations/TypesenseCollection');
const AppType = require('../common/enumerations/AppType');
const Platform = require('../common/enumerations/PlatformType');
const generalUtils = require('./generalUtils');
const { getSharedAndPublicMemoryIDs } = require('../query/rawQuery');
const contextLogger = require('./logger');

const logger = contextLogger.getContext('', {
  file: 'typesenseUtils.js',
});

const { envData } = require('../config/config');

const { INTERNAL_CALL_USERNAME, INTERNAL_CALL_PASSWORD } = envData;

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

const mapMemoryResponseData = (memories) => {
  const memoryList = memories.map((item) => ({
    memory_id: item.id,
    id: encodeSequenceIDToHashID(item.id),
    title: item.subject,
    occurred_date: moment(item.date).unix() || 0,
    description: `${item.description}` || '{}',
    is_image: !!item.is_image || false,
    preview_image: item.previewImage || '',
    media: item.media ? item.media : [],
    is_collection: !!item.is_collection || false,
    tags: item.tags || [],
    is_tag: !!item.is_tag || false,
    is_collaborator: !!item.is_collaborator || false,
    visibility: item.whocansee,
    prompt_id: encodeSequenceIDToHashID(item.prompt_id) || null,
    user_id: item.owner_id,
    author_name: item.author_name ? item.author_name : '',
    status: item.status,
    created_at: moment(item.created_at).unix() || 0,
    updated_at: moment(item.updated_at).unix() || 0,
    location: item.location || '',
    memory_approve: item.memory_approve,
  }));
  return memoryList;
};

const mapCollectionResponseData = (collections) => {
  const collectionList = collections.map((item) => ({
    collection_id: item.id,
    id: encodeSequenceIDToHashID(item.id),
    name: item.name,
    memory_count: item.memory_count,
    memories: item.memories,
    is_system: !!parseInt(item.is_system, 10),
    is_default: !!parseInt(item.is_default, 10),
    user_id: item.user_id,
    created_at: moment(item.created_at).unix() || 0,
    updated_at: moment(item.updated_at).unix() || 0,
  }));
  return collectionList;
};

const getMemoryID = (memories) => {
  const memoryID = [];
  const memoryIDs = memories.map((item) =>
    encodeSequenceIDToHashID(item.memory_id)
  );
  if (memoryIDs && memoryIDs.length) memoryID.push(memoryIDs[0]);
  return memoryID;
};

const mapMemoryData = (memories) => {
  const memoryList = memories.map((item) => ({
    memory_id: decodeHashIDToSequenceIDNumber(item.memoryID),
    id: item.memoryID,
    title: item.title,
    description: JSON.stringify(item.body.content) || '{}',
    is_image: item.isImage || false,
    preview_image: item.previewImage || '',
    media: item.media ? item.media : [],
    is_collection: item.isCollection || false,
    tags: item.tags || [],
    is_tag: item.hasTag || false,
    is_collaborator: item.isCollaborator || false,
    visibility: item.visibility,
    prompt_id: item.promptID || null,
    user_id: item.author.userID,
    author_name: item.author.name ? JSON.stringify(item.author.name) : '{}',
    status: item.status,
    occurred_date: moment(item.date.occurred).unix() || 0,
    created_at: moment(item.date.created).unix() || 0,
    updated_at: moment(item.date.updated).unix() || 0,
  }));
  return memoryList;
};

const getMemories = async (collectionID) => {
  const memoriedIntoCollection = await MemoryIntoCollection.findAll({
    where: {
      collection_id: collectionID,
      is_deleted: false,
    },
    raw: true,
    attributes: ['memory_id'],
    order: [['created_at', 'DESC']],
  });
  return memoriedIntoCollection;
};

const mapCollectionData = async (collections) => {
  const collectionList = collections.map(async (item) => {
    const memoriesIntoCollection = await getMemories(
      decodeHashIDToSequenceIDNumber(item.collectionID)
    );
    return {
      collection_id: decodeHashIDToSequenceIDNumber(item.collectionID),
      id: item.collectionID,
      name: item.name,
      memory_count: memoriesIntoCollection.length || 0,
      memories: getMemoryID(memoriesIntoCollection) || [],
      is_system: item.isSystem || false,
      is_default: item.isDefault || false,
      user_id: item.userID,
      created_at: moment(item.createdAt).unix() || null,
      updated_at: moment(item.updatedAt).unix() || null,
    };
  });
  return Promise.all(collectionList);
};

const mapMemorySearchResultData = async (memories) => {
  const memoryList = [];
  for (let i = 0; i < memories.length; i += 1) {
    const [previewImage] = await getImageUrlsFromMemoryContent(
      JSON.parse(memories[i].document.description)
    );
    const memoryItem = {
      memoryID: memories[i].document.id,
      title: memories[i].document.title,
      previewText: extractParagraph(memories[i].document.description),
      body: JSON.parse(memories[i].document.description),
      images: memories[i].document.image || [],
      previewImage: previewImage || '',
      status: memories[i].document.status,
      authorName: memories[i].document.author_name || '',
      isApprove: memories[i].document.memory_approve,
      visibility: memories[i].document.visibility,
    };

    memoryList.push(memoryItem);
  }
  return memoryList;
};

const mapMemoryDocData = async (memories) => {
  const memoryList = [];
  for (let i = 0; i < memories.length; i += 1) {
    const [previewImage] = await getImageUrlsFromMemoryContent(
      JSON.parse(memories[i].description)
    );
    const memoryItem = {
      memoryID: memories[i].id,
      title: memories[i].title,
      previewText: extractParagraph(memories[i].description),
      body: JSON.parse(memories[i].description),
      images: memories[i].image || [],
      previewImage: previewImage || '',
    };

    memoryList.push(memoryItem);
  }
  return memoryList;
};

const getMemoryDocument = async (queryObject) => {
  const { documentID, collectionName } = queryObject;
  try {
    const documentData = await typesenseClient.client
      .collections(collectionName)
      .documents(documentID)
      .retrieve();
    const memoryDocData = mapMemoryDocData([documentData]);
    return memoryDocData;
  } catch (error) {
    logger.error(`Error during search documents`);
    logger.error(error.stack);
  }
};

const mapCollectionSearchResultData = async (collections) => {
  const collectionList = collections.map(async (item) => ({
    collectionID: item.document.id,
    name: item.document.name,
    memoryCount: item.document.memory_count,
    memories:
      (await getMemoryDocument({
        documentID: item.document.memories[0],
        collectionName: TypesenseCollection.Memory,
      })) || [],
  }));

  return Promise.all(collectionList);
};

const mapPromptSearchResultData = (prompts) => {
  const promptsList = prompts.map((item) => ({
    promptID: item.document.id,
    promptQuestion: item.document.prompt_question,
    alternatePromptTitle: item.document.alternate_prompt_title || '',
    memoryTitle: item.document.memory_title || '',
    categoryID: item.document.prompt_category_id,
    image: item.document.image,
    createdAt: moment(item.document.created_at, 'X').toISOString() || null,
    updatedAt: moment(item.document.updated_at, 'X').toISOString() || null,
  }));
  return promptsList;
};

const mapPopularQueriesSearchResultData = (recentSearch) => {
  const recentSearchItems = recentSearch.map((item) => item.hits);
  const recentSearchData = recentSearchItems.flat();
  const recentSearchList = recentSearchData.map((item) => ({
    searchTerm: item.document.search_term,
    resultCount: item.document.result_count,
    collection: item.document.collection,
  }));

  // const recentSearchList = recentSearch.map((item) => ({
  //   searchTerm: item.group_key[0],
  //   resultCount: item.hits[0].document.result_count,
  //   collection: item.hits[0].document.collection,
  // }));

  const uniqueArray = recentSearchList.filter((value, index) => {
    const _value = JSON.stringify(value);
    return (
      index ===
      recentSearchList.findIndex((obj) => {
        return JSON.stringify(obj) === _value;
      })
    );
  });
  return uniqueArray.slice(0, 15);
};

const createIndex = async (requestData) => {
  const { collectionName, document } = requestData;
  try {
    await typesenseClient.client
      .collections(collectionName)
      .documents()
      .create(document);
    logger.info(`${collectionName} index created on typesense`);
  } catch (error) {
    logger.error(`Error during create index for ${collectionName}`);
    logger.error(error.stack);
  }
};

const updateIndex = async (requestData) => {
  const { collectionName, document, documentID } = requestData;
  try {
    await typesenseClient.client
      .collections(collectionName)
      .documents(documentID)
      .update(document);
    logger.info(
      `Updated index from the ${collectionName} collection on typesense`
    );
  } catch (error) {
    logger.error(`Error during update index for ${collectionName}`);
    logger.error(error.stack);
  }
};

const deleteIndex = async (requestData) => {
  const { collectionName, documentID } = requestData;
  try {
    await typesenseClient.client
      .collections(collectionName)
      .documents(documentID)
      .delete();
    logger.info(
      `Deleted index from the ${collectionName} collection on typesense`
    );
  } catch (error) {
    logger.error(`Error during delete index for ${collectionName}`);
    logger.error(error.stack);
  }
};

const searchDocuments = async (queryObject) => {
  const {
    querytext,
    collectionName,
    userID,
    pageIndex = 1,
    pageSize = 10,
  } = queryObject;
  let filterBy = '';
  let { queryby } = queryObject;
  if (collectionName == TypesenseCollection.Collection) {
    filterBy = `filter_by=user_id:=${userID}`;
  }
  if (collectionName == TypesenseCollection.Memory) {
    queryby = `title,description,location,author_name`;
    let friends = [];
    let memoryIds = [];
    const friendList = await getAllFriends(userID);
    if (friendList && friendList.length) {
      friends = friendList
        .map((friend) => {
          return `'${friend.userID}'`;
        })
        .join(',');
      const argumentsObj = {
        userID,
        status: 1,
        isDeleted: false,
        orderMemoryBy: 'updated_at',
        friends,
      };
      const sharedMemoryIDs = await getSharedAndPublicMemoryIDs(argumentsObj);
      memoryIds = sharedMemoryIDs.map((memoryID) => memoryID.id);
    }
    filterBy = `filter_by=user_id:=${userID} || (status:=1 && visibility:=4 && memory_approve:=1) || memory_id:=[${memoryIds}]`;
  }
  const endPoint = `collections/${collectionName}/documents/search?q=${querytext}&query_by=${queryby}&page=${pageIndex}&per_page=${pageSize}&${filterBy}`;
  try {
    let searchResult = [];
    let searchCount = 0;
    const searchResultData = await callTypesenseExternalService({ endPoint });
    switch (collectionName) {
      case TypesenseCollection.Memory:
        if (searchResultData && searchResultData.found > 0) {
          searchResult = await mapMemorySearchResultData(searchResultData.hits);
          searchCount = searchResultData.found;
        }

        break;
      case TypesenseCollection.Collection:
        if (searchResultData && searchResultData.found > 0) {
          searchResult = await mapCollectionSearchResultData(
            searchResultData.hits
          );
          searchCount = searchResultData.found;
        }

        break;
      case TypesenseCollection.Prompt:
        if (searchResultData && searchResultData.found > 0) {
          searchResult = await mapPromptSearchResultData(searchResultData.hits);
          searchCount = searchResultData.found;
        }

        break;

      default:
        break;
    }
    // Create index for search term for history, make async call.
    const document = {
      search_term: querytext,
      result_count: searchResultData.found,
      collection: collectionName,
      user_id: userID,
      created_at: moment().unix(),
      updated_at: moment().unix(),
    };
    createIndex({
      collectionName: TypesenseCollection.PopularQueries,
      document,
    });

    const page = generalUtils.getSearchPagingData(
      searchCount,
      +pageIndex,
      +pageSize
    );
    return { searchResult, searchCount, page };
  } catch (error) {
    logger.error(`Error during search documents`);
    logger.error(error.stack);
  }
};

const recenSearchDocuments = async (queryObject) => {
  const { userID } = queryObject;
  const querytext = '';
  const filterBy = `filter_by=user_id:=${userID}`;
  const groupBy = 'group_by=search_term';
  const collectionName = TypesenseCollection.PopularQueries;
  const endPoint = `collections/${collectionName}/documents/search?q=${querytext}&query_by=search_term&${filterBy}&${groupBy}&group_limit=3&page=1&per_page=5`;
  try {
    const searchResultData = await callTypesenseExternalService({ endPoint });
    const searchResult = mapPopularQueriesSearchResultData(
      searchResultData.grouped_hits
    );
    return searchResult;
  } catch (error) {
    logger.error(`Error during search documents`);
    logger.error(error.stack);
  }
};
module.exports = {
  mapMemoryResponseData,
  mapCollectionResponseData,
  mapMemoryData,
  createIndex,
  updateIndex,
  deleteIndex,
  searchDocuments,
  mapCollectionData,
  getMemoryID,
  recenSearchDocuments,
};
