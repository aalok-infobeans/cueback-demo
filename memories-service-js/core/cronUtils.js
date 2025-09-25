const getMemoryIDs = (memoryList) => {
  const memoryIds = memoryList.map((item) => item.id);
  return memoryIds;
};

module.exports = { getMemoryIDs };
