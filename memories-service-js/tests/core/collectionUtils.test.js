const collectionUtils = require('../../core/collectionUtils');

const collectionID = [2, 3, 5];
const memoryID = 10;
const {
  createCollectionObject,
  mapDataObject,
  dbresponseObject,
  dbmapDataObject,
  collectionsObjects,
  collectionsResObjects,
  mapMemoryCollectionDataObj,
  mapMemoryCollectionDataResObj,
  createMemoryCollectionObjRes,
  mapmemoryIntoCollectionResObj,
  mappedmemoryIntoCollectionResObj,
  mapCollectionMemories,
  mappedCollectionMemories,
} = require('../_TestMocks_/CollectionUtilsConstants');

jest.mock('../../config/config', () => {
  return {
    envData: {
      HASH_CUSTOM_ALLOWED_CODE: 'jkl1234567890xyz',
      HASH_CODE_LENGTH: 10,
      CONTENT_AUTO_DELETE_DAYS_LIMIT: 30,
    },
  };
});

describe('generalUtils functions and methods', () => {
  test('collectionUtils.mapData() should return the mapped object', () => {
    expect(collectionUtils.mapData(createCollectionObject)).toEqual(
      mapDataObject
    );
  });
  test('collectionUtils.mapResponseData() should return mapped api response object', () => {
    expect(collectionUtils.mapResponseData(dbresponseObject)).toEqual(
      dbmapDataObject
    );
  });
  test('collectionUtils.mapData() should return mapped api response object', () => {
    expect(
      collectionUtils.mapGetCollectionResponseData(collectionsObjects)
    ).toEqual(collectionsResObjects);
  });
  test('collectionUtils.mapMemoryCollectionData() should return mapped object', () => {
    expect(
      collectionUtils.mapMemoryCollectionData(mapMemoryCollectionDataObj)
    ).toEqual(mapMemoryCollectionDataResObj);
  });
  test('collectionUtils.createMemoryCollectionObject() should return mapped object', () => {
    expect(
      collectionUtils.createMemoryCollectionObject(collectionID, memoryID)
    ).toEqual(createMemoryCollectionObjRes);
  });
  test('collectionUtils.mapmemoryIntoCollectionRes() should return mapped object', () => {
    expect(
      collectionUtils.mapmemoryIntoCollectionRes(mapmemoryIntoCollectionResObj)
    ).toEqual(mappedmemoryIntoCollectionResObj);
  });
  // test('collectionUtils.mapCollectionMemoriesResData() should return mapped object', () => {
  //   expect(
  //     collectionUtils.mapCollectionMemoriesResData(mapCollectionMemories)
  //   ).toEqual(mappedCollectionMemories);
  // });
});
