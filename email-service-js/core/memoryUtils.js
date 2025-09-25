/* eslint-disable no-param-reassign */
/* eslint-disable guard-for-in */
/* eslint-disable no-restricted-syntax */
/* eslint-disable no-await-in-loop */
const {
  encodeSequenceIDToHashID,
  decodeHashIDToSequenceID,
} = require('./hashidUtils');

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
  }));
  return memoryList;
};

module.exports = {
  createMemoryShareObject,
  previewText,
  createWhoElseWasThereObject,
  createCollaboratorsObject,
  mapMemoryCollaboratorResponseData,
  buildMediaData,
  createAllFriendMemoryShareObject,
  createMemoryTagsObject,
  buildInlineMediaData,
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
};
