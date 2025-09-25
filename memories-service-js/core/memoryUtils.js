/* eslint-disable no-param-reassign */
/* eslint-disable guard-for-in */
/* eslint-disable no-restricted-syntax */
/* eslint-disable no-await-in-loop */
const {
  encodeSequenceIDToHashID,
  decodeHashIDToSequenceID,
  decodeHashIDToSequenceIDNumber,
} = require('./hashidUtils');
const { getPreSignedUrlForProfilePic } = require('../services/s3/s3');
const MediaType = require('../common/enumerations/MediaType');
const AppType = require('../common/enumerations/AppType');
const Platform = require('../common/enumerations/PlatformType');
const Season = require('../common/enumerations/Season');
const { Reaction } = require('../models');
const { callUserService } = require('./serviceCallUtils');
const { envData } = require('../config/config');
const { getCachedData } = require('./redisUtils');
const { getTotalUniqueViews } = require('../query/rawQuery');

const { CACHE_PREFIX, INTERNAL_CALL_USERNAME, INTERNAL_CALL_PASSWORD } =
  envData;
const redisKeyForUser = `${CACHE_PREFIX}-Users`;
const headersObj = {
  username: INTERNAL_CALL_USERNAME,
  password: INTERNAL_CALL_PASSWORD,
  apptype: AppType.MicroService,
  platform: Platform.Other,
};

const getUserEndPoint = '/v1/users/userbyid/';
const createMemoryShareObject = (selectedFriends, memoryId) => {
  const memoryShareObject = selectedFriends.map((item) => ({
    user_id: item,
    memory_id: memoryId,
  }));
  return memoryShareObject;
};
const createWhoElseWasThereObject = (whoElseWasThere, memoryID) => {
  const memorywhoElseWasThereObject = whoElseWasThere.map((item) => ({
    user_id: item,
    memory_id: memoryID,
  }));
  return memorywhoElseWasThereObject;
};
const createCollaboratorsObject = (collaborators, memoryID) => {
  const memoryCollaboratorsObject = collaborators.map((item) => ({
    user_id: item,
    memory_id: memoryID,
  }));
  return memoryCollaboratorsObject;
};
const createMemoryTagsObject = (tags, memoryID) => {
  const memoryTagsObject = tags.map((item) => ({
    tag: item,
    memory_id: memoryID,
  }));
  return memoryTagsObject;
};

// this will be called before we save the memory content into DB.
// we need to scan the content of the memory, look for image tags,
// and then strip away the token and time parameters from the image url.
// the stripped away URL will be the object URL which we will save in memory DB.
const replacePreSignedUrlsWithObjectUrls = (contents) => {
  for (const key in contents) {
    const value = contents[key];
    if (value && typeof value === 'object') {
      if (value.type === MediaType.Image) {
        const [url] = value.attrs.src.split('?');
        value.attrs.src = url;
      }
      replacePreSignedUrlsWithObjectUrls(value);
    }
  }
  return contents;
};

const generatePresignedURLforProfilePic = async (selectedFriends) => {
  const selectedFriendsObject = selectedFriends.map(async (item) => ({
    name: item.name,
    userID: item.userID,
    profilePicture: item.profilePicture,
    profilePictureImage: item.profilePicture.upload
      ? await getPreSignedUrlForProfilePic(item.profilePicture.upload)
      : '',
  }));
  return Promise.all(selectedFriendsObject);
};

// takes in json
const getImageUrlsFromMemoryContent = (doc) => {
  const imagesUrls = [];

  function extractImagesFromContent(content) {
    content.forEach((item) => {
      if (item.type === 'image' && item.attrs && item.attrs.src) {
        imagesUrls.push(item.attrs.src);
      }
      if (item.content) {
        extractImagesFromContent(item.content);
      }
    });
  }

  if (doc && doc.content) {
    extractImagesFromContent(doc.content);
  }
  return imagesUrls;
};

async function addPreviewImageToMemories(memory) {
  for (let i = 0; i < memory.length; i += 1) {
    // let selectedFriendsData = [];
    const { content } = memory[i].body;
    // const { selectedFriends } = memory[i];
    const imagesUrls = getImageUrlsFromMemoryContent(content);
    [memory[i].previewImage] = imagesUrls;
    memory[i].imageCount = imagesUrls.length;
  }
  return memory;
}

const filterUserObjectData = (usersData) => {
  const filterData = usersData.map((item) => ({
    name: item.name,
    userID: item.userID,
    bio: item.bio,
    profilePicture: item.profilePicture,
    roleID: item.roleID,
  }));
  return filterData;
};

async function groupReactionsAndAttachThemToMemories(
  memories,
  userResponseMap,
  reactions
) {
  const groupedReactions = reactions.reduce((acc, reaction) => {
    const memoryID = reaction.memory_id;
    const reactionEmoji = reaction.reaction_emoji; // Use reaction_emoji for grouping

    // Initialize memory group if it doesn't exist
    if (!acc[memoryID]) {
      acc[memoryID] = {};
    }

    // Initialize reaction emoji group if it doesn't exist
    if (!acc[memoryID][reactionEmoji]) {
      acc[memoryID][reactionEmoji] = [];
    }

    // Add reaction to the emoji group
    acc[memoryID][reactionEmoji].push(reaction);

    return acc;
  }, {});

  // Map and format reactions and add them to the memories
  memories.forEach((memory) => {
    const memoryID = decodeHashIDToSequenceIDNumber(memory.memoryID);
    if (groupedReactions[memoryID]) {
      // Calculate the total reaction count for this memory
      const reactionCount = Object.values(groupedReactions[memoryID]).reduce(
        (sum, reactionGroup) => sum + reactionGroup.length,
        0
      );

      // Add the reactionCount to the memory object
      memory.reactionCount = reactionCount;

      // Map reactions to the desired format and add them to the memory
      memory.reactions = Object.entries(groupedReactions[memoryID]).map(
        ([reactionEmoji, groupedReactionList]) => {
          const users = groupedReactionList.map((reaction) => {
            const user = userResponseMap.get(reaction.user_id);
            return {
              reactionID: encodeSequenceIDToHashID(reaction.id),
              userID: user.userID,
              name: `${user.name.first} ${user.name.last}`,
              createdAt: reaction.created_at,
              updatedAt: reaction.updated_at,
            };
          });

          return {
            reactionEmoji,
            count: groupedReactionList.length,
            users,
          };
        }
      );
    }
  });
}

async function getUsersFromCacheOrUserService(userIDs, authorID) {
  const userResponseMap = new Map();
  const usersToFetchFromUserService = [];
  await Promise.all(
    userIDs.map(async (userID) => {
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

  if (usersToFetchFromUserService.length > 0) {
    headersObj.userID = authorID;
    const userResponse = await callUserService({
      endPoint: `${getUserEndPoint}${usersToFetchFromUserService.join(',')}`,
      headers: headersObj,
    });
    userResponse.data.forEach((user) => {
      userResponseMap.set(user.userID, user);
    });
  }

  return userResponseMap;
}

async function getMemoryViewCount(memoryID) {
  // a view is counted as a unique user viewing the memory, this can be picked from memory_view table.
  // also a view is any interaction with the memory - reaction, comment, reply.
  // we need to get all these interactions and then de-dupe the views based on the timestamp.
  // if there are entries in memory_view table for a day, and also there is a reaction or comment on the same day, we need to count it as 1 view.
  const uniqueViews = await getTotalUniqueViews(memoryID);

  // Process the results to sum the counts
  const totalViews = uniqueViews.reduce((acc, { count }) => acc + count, 0);

  return totalViews;
}

async function addReactionsAndViewsToMemories(memories, authorID) {
  const splitMemories = memories.reduce(
    (acc, memory) => {
      if (memory.author.userID === authorID) {
        memory.reactionCount = 0;
        memory.reactions = [];
        memory.views = 0;
        // Add the memory to the authoredMemories list
        acc.authoredMemories.push(memory);

        // Decode the memoryID and add it to the authorMemoryIDs list
        acc.authorMemoryIDs.push(
          decodeHashIDToSequenceIDNumber(memory.memoryID)
        );
      } else {
        acc.unauthoredMemories.push(memory);
        acc.unauthoredMemoryIDs.push(
          decodeHashIDToSequenceIDNumber(memory.memoryID)
        );
      }
      return acc;
    },
    {
      authoredMemories: [],
      authorMemoryIDs: [],
      unauthoredMemories: [],
      unauthoredMemoryIDs: [],
    }
  );
  const {
    authoredMemories,
    authorMemoryIDs,
    unauthoredMemories,
    unauthoredMemoryIDs,
  } = splitMemories;

  // early return if there are no authored memories
  if (authorMemoryIDs.length > 0) {
    // Get reactions for all memories authored by the authorID
    const reactionsOnAuthoredMemories = await Reaction.findAll({
      where: {
        memory_id: authorMemoryIDs,
      },
    });

    // Fetch user details for all the reactions
    const userResponseMap = await getUsersFromCacheOrUserService(
      reactionsOnAuthoredMemories.map((reaction) => reaction.user_id),
      authorID
    );

    await groupReactionsAndAttachThemToMemories(
      authoredMemories,
      userResponseMap,
      reactionsOnAuthoredMemories
    );
  }

  if (unauthoredMemories.length > 0) {
    // get reactions of unauthored memories which the user might have responded.
    // we need to add logged in users reaction to public or shared memories
    const reactionsOnUnauthoredMemories = await Reaction.findAll({
      where: {
        memory_id: unauthoredMemoryIDs,
        user_id: authorID,
      },
    });
    const userResponseMap = await getUsersFromCacheOrUserService(
      reactionsOnUnauthoredMemories.map((reaction) => reaction.user_id),
      authorID
    );

    await groupReactionsAndAttachThemToMemories(
      unauthoredMemories,
      userResponseMap,
      reactionsOnUnauthoredMemories
    );
  }

  // also add views to authored memories.
  const viewCountPromises = authoredMemories.map((memory) => {
    const memoryID = decodeHashIDToSequenceIDNumber(memory.memoryID);
    return getMemoryViewCount(memoryID);
  });

  // Wait for all view count promises to resolve
  const viewCounts = await Promise.all(viewCountPromises);

  // Update each memory object with its corresponding view count
  authoredMemories.forEach((memory, index) => {
    memory.views = viewCounts[index];
  });
}

const mapData = (body) => {
  let whoElseWasThereFlag = false;

  const {
    title,
    content,
    isImage,
    isDigitalArchive,
    visibility,
    whoElseWasThere,
    location,
    hasTag,
    allowComment,
    isCollaborative,
    promptType,
    promptID,
    status,
    mindpopID,
    author,
    occurred,
    oldCueNID,
    isSeason,
  } = body;

  if (whoElseWasThere && whoElseWasThere.length) {
    whoElseWasThereFlag = true;
  }
  const mappedData = {
    subject: title,
    description: JSON.stringify(replacePreSignedUrlsWithObjectUrls(content)),
    is_image: isImage,
    is_digital_archive: isDigitalArchive,
    whocansee: visibility,
    whoelsewasthere: whoElseWasThereFlag,
    location,
    is_tag: hasTag,
    allow_comment: allowComment,
    is_collaborator: isCollaborative,
    prompt_type: promptType,
    prompt_id: promptID,
    status,
    mindpop_id: mindpopID,
    owner_id: author,
    date: occurred,
    old_cue_nid: oldCueNID,
    is_season: isSeason,
  };
  return mappedData;
};
function previewText(text = '') {
  return text.split('.')[0].replace(/(<([^>]+)>)/gi, '');
}

function extractParagraph(paragraph) {
  const memoryContent = JSON.parse(paragraph);
  if (Object.keys(memoryContent).length === 0) {
    return '';
  }
  const contents = memoryContent.content.content || memoryContent.content;
  let textStr = '';
  if (contents && contents.length) {
    for (let i = 0; i < contents.length; i += 1) {
      if (contents[i].type === 'paragraph') {
        const paraContent = contents[i].content;
        if (paraContent && paraContent.length) {
          for (let j = 0; j < paraContent.length; j += 1) {
            if (paraContent[j].type === 'text') {
              textStr += paraContent[j].text;
            }
          }
        }
      }
    }
    if (textStr.length > 0) {
      return `${previewText(textStr)}.`;
    }
    return '';
  }
  return '';
}

const mapResponseData = (memories) => {
  const memoryList = memories.map((item) => ({
    memoryID: encodeSequenceIDToHashID(item.id),
    title: item.subject,
    body: {
      content: JSON.parse(item.description),
      preview: extractParagraph(item.description),
    },
    isImage: item.is_image,
    isDigitalArchive: item.is_digital_archive,
    visibility: item.whocansee,
    whoElseWasThere: item.MemoryWhoElseWasTheres || [],
    location: {
      name: item.location,
      coordinates: { x: item.latitude, y: item.longitude },
    },
    hasTag: item.is_tag,
    tags: item.MemoryTags || [],
    allowComment: item.allow_comment,
    isCollaborative: item.is_collaborator,
    collaborators: item.MemoryCollaborators,
    previewImage: item.previewImage || '-',
    media: item.media ? item.media : [],
    imageCount: item.imageCount || 0,
    promptID: encodeSequenceIDToHashID(item.prompt_id),
    promptType: item.prompt_type,
    prompt: item.prompt || {},
    status: item.status,
    mindpopID: item.mindpop_id,
    author: item.owner_id || {},
    date: {
      occurred: item.date || null,
      published: item.published_at || null,
      updated: item.updated_at || null,
      created: item.created_at || null,
    },
    selectedFriends: item.MemoryShares || [],
    collections: item.MemoryIntoCollections || [],
    commentCount: item.commentCount || 0,
    oldCueNID: item.old_cue_nid || '',
    season: item.is_season ? Season.getSeasonFromDate(item.date) : '',
  }));
  return memoryList;
};

const mapMemoryCollaboratorResponseData = (collaborators) => {
  const collaboratorList = collaborators.map((item) => ({
    memoryID: item.memory_id,
    reminded: item.reminded,
    color: item.color,
    status: item.action_status,
    user: item.user || {},
    date: {
      lastActionDate: item.last_action_date || null,
      updated: item.updated_at || null,
      created: item.created_at || null,
    },
  }));
  return collaboratorList;
};

const buildMediaData = (imageURLs) => {
  const media = [];
  for (let i = 0; i < imageURLs.length; i += 1) {
    const url = imageURLs[i];
    const urlParams = url.split('?')[1];
    const paramsObject = Object.fromEntries(new URLSearchParams(urlParams));
    media.push(paramsObject);
  }
  return media;
};

const buildInlineMediaData = (imageURLs) => {
  const media = [];
  for (let i = 0; i < imageURLs.length; i += 1) {
    const url = imageURLs[i];

    const urlParams = url.split('/');
    const imageName = urlParams[urlParams.length - 1];
    const paramsObject = {
      key: imageName,
      isBlackAndWhite: false,
      colorise: false,
      url,
    };
    media.push(paramsObject);
  }
  return media;
};

const createAllFriendMemoryShareObject = (allFriends, memoryId) => {
  const memoryShareObject = allFriends.map((item) => ({
    user_id: item.userID,
    memory_id: memoryId,
  }));
  return memoryShareObject;
};

const getMediaUrlsFromMemoryContent = async (contents, mediaLinks) => {
  for (const key in contents) {
    const value = contents[key];
    if (value && typeof value === 'object') {
      if (value.type === 'image') {
        mediaLinks.push(value.attrs.src);
      }
      getMediaUrlsFromMemoryContent(value, mediaLinks);
    }
  }
  return mediaLinks;
};

const compareOldAndNewMediaLinks = async (oldMediaLinks, newMediaLinks) => {
  const addedLinks = newMediaLinks.filter(
    (link) => !oldMediaLinks.includes(link)
  );
  const removedLinks = oldMediaLinks.filter(
    (link) => !newMediaLinks.includes(link)
  );

  return { addedLinks, removedLinks };
};

const mapMemoryDataList = (response) => {
  const memoryListWithTitle = response.rows.map((item) => ({
    memoryID: encodeSequenceIDToHashID(item.id),
    title: item.subject,
    status: item.status,
    date: {
      occurred: item.date || null,
      published: item.published_at || null,
      updated: item.updated_at || null,
      created: item.created_at || null,
    },
  }));

  return memoryListWithTitle;
};
const createCollectionMemoryObject = (memoryIds, collectionId) => {
  const memoryCollectionObject = memoryIds.map((item) => ({
    collection_id: collectionId,
    memory_id: item,
  }));

  return memoryCollectionObject;
};
const mapHashValuesToMemoryIds = (responseData) => {
  const memoryIdList = responseData.map((item) =>
    decodeHashIDToSequenceID(item)
  );
  return memoryIdList;
};

const createPopularPromptObject = (responseData) => {
  const promptIDsObject = responseData.map((item) => ({
    promptID: item.prompt_id,
    memoryCount: item.memory_count,
  }));

  return promptIDsObject;
};

const mapcollectionShareDetails = (collectionShareData) => {
  const memoryShareObject = collectionShareData.map((item) => ({
    userID: item.user_id,
  }));
  return memoryShareObject;
};

const mapcollaboratorDetails = (collaborators) => {
  const collaboratorsObject = collaborators.map((item) => ({
    userID: item.user_id,
    color: item.color || '',
    authorID: item.authorid || '',
  }));
  return collaboratorsObject;
};

const mapcollaboratorDetailsforCache = (collaborators) => {
  const collaboratorsObject = collaborators.map((item) => ({
    userID: item.userID,
    color: item.color || '',
    authorID: item.authorID || '',
  }));
  return collaboratorsObject;
};

// Function to compare arrays and merge objects
function mergeArraysBasedOnUserID(array1, array2) {
  const result = [];

  // Create a map of array2 based on userID for efficient lookup
  const map = new Map();
  array2.forEach((obj) => map.set(obj.userID, obj));

  // Iterate through array1
  array1.forEach((obj1) => {
    const obj2 = map.get(obj1.userID);
    if (obj2) {
      // If a matching object is found in array2, merge them
      const mergedObject = { ...obj1, ...obj2 };
      result.push(mergedObject);
    } else {
      // If no matching object is found, add obj1 as is
      result.push(obj1);
    }
  });
  return result;
}

const mapCollaboratorData = (userObjects, MemoryCollaborators) => {
  const memoryCollaboratorsObjects = MemoryCollaborators.map(
    (item) => item.dataValues
  );
  const collaboratorData = mapcollaboratorDetails(memoryCollaboratorsObjects);
  const mergedArray = mergeArraysBasedOnUserID(userObjects, collaboratorData);
  return mergedArray;
};

const mapCollaboratorDataForCache = (userObjects, MemoryCollaborators) => {
  const collaboratorData = mapcollaboratorDetailsforCache(MemoryCollaborators);
  const mergedArray = mergeArraysBasedOnUserID(userObjects, collaboratorData);
  return mergedArray;
};

const setCaption = (imageScr, medias) => {
  let caption = '';
  const result = medias.filter(
    (media) => media.mediaPath.original === imageScr
  );

  if (result.length > 0) {
    caption = result[0].caption;
  }

  return caption;
};

const addCaptionInMediaMemoryContent = async (contents, medias) => {
  for (const key in contents) {
    const value = contents[key];
    if (value && typeof value === 'object') {
      if (value.type === 'image') {
        value.attrs.caption = setCaption(value.attrs.src, medias);
      }
      addCaptionInMediaMemoryContent(value, medias);
    }
  }
  return contents;
};

const mapMediaList = (medias) => {
  const mediasObject = medias.map((item) => ({
    mediaPath: JSON.parse(item.media_path),
    caption: item.caption || '',
  }));
  return mediasObject;
};

const mapGetMemoryResponseData = (memories) => {
  const memoryList = memories.map((item) => ({
    memoryID: encodeSequenceIDToHashID(item.id),
    title: item.subject,
    body: {
      content: JSON.parse(item.description),
      preview: extractParagraph(item.description),
    },
    approvalStatus: item.memory_approve,
    visibility: item.whocansee,
    status: item.status,
    author: item.owner_id,
    occurred: item.date || null,
    published: item.published_at || null,
    updated: item.updated_at || null,
    created: item.created_at || null,
    pinDate: item.pinned_display_start_date || null,
  }));
  return memoryList;
};

module.exports = {
  createMemoryShareObject,
  mapData,
  mapResponseData,
  previewText,
  createWhoElseWasThereObject,
  createCollaboratorsObject,
  mapMemoryCollaboratorResponseData,
  buildMediaData,
  createAllFriendMemoryShareObject,
  createMemoryTagsObject,
  buildInlineMediaData,
  replacePreSignedUrlsWithObjectUrls,
  getImageUrlsFromMemoryContent,
  addPreviewImageToMemories,
  getMediaUrlsFromMemoryContent,
  compareOldAndNewMediaLinks,
  mapMemoryDataList,
  createCollectionMemoryObject,
  mapHashValuesToMemoryIds,
  createPopularPromptObject,
  extractParagraph,
  filterUserObjectData,
  mapcollectionShareDetails,
  mapCollaboratorData,
  mapCollaboratorDataForCache,
  addCaptionInMediaMemoryContent,
  mapMediaList,
  mapGetMemoryResponseData,
  addReactionsAndViewsToMemories,
};
