/* eslint-disable camelcase */
/* eslint-disable no-param-reassign */
/* eslint-disable guard-for-in */
/* eslint-disable no-restricted-syntax */
/* eslint-disable no-await-in-loop */
const { generateHTML } = require('@tiptap/html');
const { StarterKit } = require('@tiptap/starter-kit');
const { Image } = require('@tiptap/extension-image');
const { Underline } = require('@tiptap/extension-underline');
const { Collaborative } = require('./CollaborativeMark');
const {
  encodeSequenceIDToHashID,
  decodeHashIDToSequenceID,
} = require('./hashidUtils');

const mapBookCreationRequests = (books) => {
  const booksObject = books.map((item) => ({
    bookID: encodeSequenceIDToHashID(item.id),
    userID: item.user_id,
    bookTitle: item.title,
    bookStatus: item.book_status,
    memoryCount: item.memoryCount,
    createdAt: item.created_at,
    updatedAt: item.updated_at,
  }));
  return booksObject;
};

const mapBookCreationData = (body) => {
  const { title, userID } = body;
  return {
    title,
    user_id: userID,
  };
};

const mapHashValuesToMemoryIds = (responseData) => {
  const memoryIdList = responseData.map((item) =>
    decodeHashIDToSequenceID(item)
  );
  return memoryIdList;
};

const createBookMemoryObject = (memoryIds, bookID) => {
  const memoryCollectionObject = memoryIds.map((item) => ({
    book_id: bookID,
    memory_id: item,
    memory_updated: new Date(), // Can be change later on
  }));

  return memoryCollectionObject;
};

const mapBookResponseData = (responseData) => {
  const { id, title, user_id, created_at, updated_at, book_status } =
    responseData;
  const mappedData = {
    bookID: encodeSequenceIDToHashID(id),
    title,
    userID: user_id,
    bookStatus: book_status,
    createdAt: created_at,
    updatedAt: updated_at,
  };
  return mappedData;
};

const mapBookAndMemories = (bookData, bookMemoryData) => {
  const { id, title, user_id, created_at, updated_at, book_status } = bookData;
  const bookMemoryObject = bookMemoryData.map((item) => ({
    bookID: encodeSequenceIDToHashID(id),
    memoryID: encodeSequenceIDToHashID(item.memory_id),
    title,
    userID: user_id,
    bookStatus: book_status,
    createdAt: created_at,
    updatedAt: updated_at,
  }));
  return bookMemoryObject;
};

const mapBookAndMemoriesData = (bookData, bookMemoryData) => {
  const { id, title, user_id, created_at, updated_at, book_status } = bookData;
  const memoryID = bookMemoryData.map((item) =>
    encodeSequenceIDToHashID(item.memory_id)
  );
  const book = {
    bookID: encodeSequenceIDToHashID(id),
    title,
    userID: user_id,
    bookStatus: book_status,
    createdAt: created_at,
    updatedAt: updated_at,
  };

  return { book, memoryID };
};

const mapBookCreationRequestsForAdmin = (books) => {
  const booksObject = books.map((item) => ({
    bookID: encodeSequenceIDToHashID(item.id),
    user: item.user,
    bookTitle: item.title,
    bookStatus: item.book_status,
    memoryCount: item.memoryCount,
    createdAt: item.created_at,
    updatedAt: item.updated_at,
  }));
  return booksObject;
};

const mapBookMemoryDataList = (response) => {
  const memoryList = response.map((item) => ({
    memoryID: encodeSequenceIDToHashID(item.id),
    title: item.subject,
    description: item.description,
    ownerID: item.owner_id,
    memoryDate: item.date,
    memoryLocation: item.location,
    collections: item.MemoryIntoCollections,
    commentandreplies: item.commentandReply,
  }));

  return memoryList;
};

const mapBookMemoryList = (response) => {
  const memoryListWithTitle = response.rows.map((item) => ({
    memoryID: encodeSequenceIDToHashID(item.memory_id),
    title: item['Memory.subject'],
    description: item['Memory.description'],
    ownerID: item['Memory.owner_id'],
  }));

  return memoryListWithTitle;
};

const mapMemoryIDs = (response) => {
  const memoryIDs = response.map((item) => item.memory_id);
  return memoryIDs;
};

const mapmemoryIntoCollectionRes = (responseData) => {
  const memoryCollectionObject = responseData.map(
    (item) => item.Collection.name
  );
  return memoryCollectionObject;
};

const extractParagraph = (doc, paragraph) => {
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
              textStr += `${doc.writeText(
                paraContent[j].text
              )} ${doc.addLine()} ${doc.addLine()}`;
            }
          }
        }
      }
    }
    if (textStr.length > 0) {
      return textStr;
    }
    return '';
  }
  return '';
};

// Function to sort the array by the name property alphabetically
const sortByTitle = (array) => {
  return array.sort((a, b) => {
    const titleA = a.title.toUpperCase(); // Ignore upper and lowercase
    const titleB = b.title.toUpperCase(); // Ignore upper and lowercase

    if (titleA < titleB) {
      return -1; // titleA comes before titleB
    }
    if (titleA > titleB) {
      return 1; // titleA comes after titleB
    }

    return 0; // titles are equal
  });
};

const sortByAlphabets = (array) => {
  return array.sort((a, b) =>
    a.title.trim().localeCompare(b.title.trim(), undefined, { numeric: true })
  );
};

// Function to sort the array by the memoryDate property
const sortByDate = (array) => {
  return array.sort((a, b) => {
    const dateA = new Date(a.memoryDate);
    const dateB = new Date(b.memoryDate);

    return dateA - dateB; // Sort by ascending order
  });
};

// takes in json
const getImageUrlsFromMemoryContent = (doc) => {
  const imagesUrls = [];

  function extractImagesFromContent(content) {
    content.forEach((item) => {
      if (item.type === 'image' && item.attrs && item.attrs.src) {
        imagesUrls.push({
          url: item.attrs.src,
          caption: item.attrs.caption || '',
        });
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

const getHtmlContentFromMemory = (content) => {
  try {
    const html = generateHTML(JSON.parse(content), [
      StarterKit,
      Image.configure({
        inline: true,
      }),
      Collaborative,
      Underline,
    ]);
    return html;
  } catch (error) {
    return '';
  }
};

module.exports = {
  mapBookCreationRequests,
  mapBookCreationData,
  mapHashValuesToMemoryIds,
  createBookMemoryObject,
  mapBookResponseData,
  mapBookAndMemories,
  mapBookAndMemoriesData,
  mapBookCreationRequestsForAdmin,
  mapBookMemoryDataList,
  mapBookMemoryList,
  mapMemoryIDs,
  mapmemoryIntoCollectionRes,
  extractParagraph,
  sortByTitle,
  sortByDate,
  sortByAlphabets,
  getImageUrlsFromMemoryContent,
  getHtmlContentFromMemory,
};
