/* eslint-disable camelcase */
const { encodeSequenceIDToHashID } = require('./hashidUtils');

const mapResponseData = (body) => {
  const { id, name, created_at, updated_at, emoji } = body;
  return {
    categoryID: encodeSequenceIDToHashID(id),
    name,
    emoji,
    createdAt: created_at,
    updatedAt: updated_at,
  };
};

const mapDbResponseData = (categoryData) => {
  const categoryList = categoryData.map((item) => ({
    categoryID: encodeSequenceIDToHashID(item.id),
    name: item.name,
    emoji: item.emoji,
    createdAt: item.created_at || null,
    updatedAt: item.updated_at || null,
  }));
  return categoryList;
};

module.exports = {
  mapResponseData,
  mapDbResponseData,
};
