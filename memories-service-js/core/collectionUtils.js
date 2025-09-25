const moment = require('moment');
const { extractParagraph } = require('./memoryUtils');
const MemoryStatusType = require('../common/enumerations/MemoryStatusType');
const Notification = require('../common/enumerations/Notification');
const CollectionVisibility = require('../common/enumerations/CollectionVisibility');
const { envData } = require('../config/config');
const EmailService = require('../services/email/SendgridEmailByDynamicTemplate');
const { MemoryIntoCollection } = require('../models');

const { CONTENT_AUTO_DELETE_DAYS_LIMIT, BOOK_ORDER_ADMIN_EMAIL } = envData;
/* eslint-disable camelcase */
const {
  encodeSequenceIDToHashID,
  decodeHashIDToSequenceID,
  decodeHashIDToSequenceIDNumber,
} = require('./hashidUtils');

const mapData = (body) => {
  const {
    name,
    userID,
    parentID = null,
    isDefault,
    isBook,
    isBookOrdered,
  } = body;
  return {
    name,
    user_id: userID,
    parent_id: parentID,
    is_default: isDefault,
    is_book: isBook,
    is_book_ordered: isBookOrdered,
  };
};
const mapResponseData = (responseData) => {
  const {
    id,
    name,
    user_id,
    created_at,
    updated_at,
    parent_id,
    is_default,
    is_book,
    is_book_ordered,
  } = responseData;
  const mappedData = {
    collectionID: encodeSequenceIDToHashID(id),
    name,
    userID: user_id,
    parentID: parent_id,
    createdAt: created_at,
    updatedAt: updated_at,
    isDefault: is_default,
    isBook: is_book,
    isBookOrdered: is_book_ordered,
  };
  return mappedData;
};
const mapGetCollectionResponseData = (collections) => {
  const collectionList = collections.map((item) => ({
    collectionID: encodeSequenceIDToHashID(item.id),
    name: item.name,
    userID: item.user_id,
    parentID: item.parent_id,
    isDefault: item.is_default,
    createdAt: item.created_at,
    updatedAt: item.updated_at,
    isBook: item.is_book,
    isBookOrdered: item.is_book_ordered,
  }));
  return collectionList;
};
const mapMemoryCollectionData = (params) => {
  const { collectionID, memoryID } = params;
  return {
    collection_id: collectionID,
    memory_id: memoryID,
  };
};

const createMemoryCollectionObject = (collectionIds, memoryId) => {
  const memoryCollectionObject = collectionIds.map((item) => ({
    collection_id: item,
    memory_id: memoryId,
  }));
  return memoryCollectionObject;
};

const mapmemoryIntoCollectionRes = (responseData) => {
  const memoryCollectionObject = responseData.map((item) => ({
    collectionID: encodeSequenceIDToHashID(item.collection_id),
    memoryID: encodeSequenceIDToHashID(item.memory_id),
    createdAt: item.created_at,
    updatedAt: item.updated_at,
    name: item.Collection.name,
    isSystem: item.Collection.is_system,
  }));
  return memoryCollectionObject;
};

const getDaysLeftToAutoDelete = (updatedDate, memoryStatus) => {
  let daysLeft = 0;
  if (+memoryStatus === MemoryStatusType.Deleted) {
    const current = new Date().toISOString();
    const updatedDateObj = moment(updatedDate);
    const currentDateObj = moment(current);
    const daysDifference = currentDateObj.diff(updatedDateObj, 'days');
    const remainingDays = CONTENT_AUTO_DELETE_DAYS_LIMIT - daysDifference;
    daysLeft = remainingDays;
  } else {
    daysLeft = null;
  }
  return daysLeft;
};

const mapCollectionMemoriesResData = (collectionMemories, collectionData) => {
  const { id, name, is_system, is_default } = collectionData;
  const collectionList = collectionMemories.map((item) => ({
    collectionID: encodeSequenceIDToHashID(id),
    name,
    isSystem: !!is_system,
    isDefault: !!is_default,
    memoryID: encodeSequenceIDToHashID(item.id),
    memoryTitle: item.subject,
    status: item.status,
    authorID: item.owner_id,
    isCollaborator: !!item.is_collaborator,
    daysLeftToAutoDelete: getDaysLeftToAutoDelete(item.updated_at, item.status),
    date: {
      occurred: item.date || null,
      published: item.published_at || null,
      updated: item.updated_at || null,
      created: item.created_at || null,
    },
  }));
  return collectionList;
};

const mapHashValuesToCollectionId = (responseData) => {
  const collectionIdList = responseData.map((item) =>
    decodeHashIDToSequenceID(item)
  );
  return collectionIdList;
};

const mapCollectionWithMemoryDetailsRes = (
  collectionData,
  memoryResponseData,
  memoryCounter
) => {
  const memoryCounts = memoryCounter;
  const collectionWithMemoryDetails = {
    collectionID: encodeSequenceIDToHashID(collectionData.id),
    name: collectionData.name,
    slug: collectionData.slug,
    isDefault: collectionData.is_default,
    isSystem: collectionData.is_system,
    isPinned: collectionData.is_pinned,
    authorID: collectionData.user_id,
    visibility: collectionData.visibility,
    memoryCount: memoryCounts.memoryCount,
    memoryDetails:
      memoryResponseData && memoryResponseData.length > 0
        ? {
            memoryTitle: memoryResponseData[0].subject || '',
            details: JSON.parse(memoryResponseData[0].description) || '',
            previewText:
              extractParagraph(memoryResponseData[0].description) || '',
          }
        : {
            memoryTitle: '',
            details: '',
            previewText: '',
          },
  };
  return collectionWithMemoryDetails;
};

const mapCollectionTypeDataResponse = (responseData) => {
  const collectionTypeList = responseData.rows.map((item) => ({
    collectionID: encodeSequenceIDToHashID(item.id),
    name: item.name,
    isDefault: item.is_default,
    isSystem: item.is_system,
    visibility: item.visibility,
    authorID: item.user_id,
  }));
  return collectionTypeList;
};

const createPinnedAndOtherCollectionsObject = (collections) => {
  const pinnedCollections = collections.filter((item) => item.isPinned == true);
  const otherCollections = collections.filter((item) => item.isPinned != true);

  return { pinnedCollections, otherCollections };
};

const lastSoftDeletedCollectionID = (collectionResult) => {
  const data = [];
  for (let i = 0; i < collectionResult.length; i += 1) {
    const collectionIDs = collectionResult[i].id;
    data.push(collectionIDs);
  }
  return data;
};

const mapAdminCollectionData = (body) => {
  const { name } = body;
  return {
    name,
  };
};

const mapSharedCollectionData = (id, cognitoID) => {
  return {
    collection_id: id,
    user_id: cognitoID,
  };
};

const lastSharedCollectionDeleted = (collectionResult) => {
  /*  eslint-disable no-return-assign */
  /* eslint-disable no-param-reassign */
  const collectionIDs = collectionResult
    .filter(
      (collection) => (collection.visibility = CollectionVisibility.Shared)
    )
    .map((collection) => collection.id);
  return collectionIDs;
};

const mapMemories = (responseData) => {
  const memoryIDList = responseData.map((item) => {
    return item.memory_id;
  });
  return memoryIDList;
};

const mapSharedUserId = (responseData) => {
  const userIDList = responseData.map((item) => {
    return item.user_id;
  });
  return userIDList;
};

const getNumMemoriesInCollection = async (collectionID) => {
  const count = await MemoryIntoCollection.count({
    where: {
      collection_id: collectionID,
      is_deleted: false,
    },
  });
  return count;
};

const handleBookOrder = async (collection, loggedInUser) => {
  // send order confirmation mail to user and admin
  // send mail to user first
  const numMemoriesInCollection = await getNumMemoriesInCollection(
    decodeHashIDToSequenceIDNumber(collection.collectionID)
  );
  const data = {
    firstName: loggedInUser.given_name,
    numMemoriesInCollection,
  };
  const emailTemplateInfo = {
    data,
    templateID: Notification.BookOrderConfirmation,
    groupID: undefined,
    previewText: `We’re working on your book. Our designers will reach out soon for the next steps! `,
  };

  const emailService = new EmailService();
  await emailService.sendMailWithDynamicTemplate(
    null,
    loggedInUser.email,
    `Your Life Stories Book order was received!`,
    emailTemplateInfo
  );

  // send mail to admin
  const adminData = {
    userName: loggedInUser.name,
    userEmail: loggedInUser.email,
    numMemoriesInCollection,
    promotionText: `(10% off)`,
  };

  const adminEmailTemplateInfo = {
    data: adminData,
    templateID: Notification.BookOrderNotificationToAdmin,
    groupID: undefined,
    previewText: `New book order received!`,
  };
  await emailService.sendMailWithDynamicTemplate(
    null,
    BOOK_ORDER_ADMIN_EMAIL,
    `New book order received!`,
    adminEmailTemplateInfo
  );
};

module.exports = {
  mapData,
  mapResponseData,
  mapGetCollectionResponseData,
  createMemoryCollectionObject,
  mapMemoryCollectionData,
  mapmemoryIntoCollectionRes,
  mapCollectionMemoriesResData,
  mapHashValuesToCollectionId,
  mapCollectionWithMemoryDetailsRes,
  mapCollectionTypeDataResponse,
  createPinnedAndOtherCollectionsObject,
  getDaysLeftToAutoDelete,
  lastSoftDeletedCollectionID,
  mapAdminCollectionData,
  mapSharedCollectionData,
  mapMemories,
  mapSharedUserId,
  lastSharedCollectionDeleted,
  handleBookOrder,
};
