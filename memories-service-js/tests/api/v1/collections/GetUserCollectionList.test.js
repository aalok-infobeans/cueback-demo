jest.mock('../../../../models', () => {
  const mClient = {
    connect: jest.fn(),
    query: jest.fn(),
    end: jest.fn(),
  };
  return { Client: jest.fn(() => mClient) };
});
jest.mock('../../../../core/serviceCallUtils', () => {
  return jest.fn();
});

jest.mock('../../../../core/collectionUtils', () => {
  return {
    mapCollectionTypeDataResponse: jest.fn().mockReturnValue({
      collectionID: '50z3703769',
      name: 'College Memories',
      isDefault: 1,
      isSystem: 1,
    }),
  };
});

const GetUserCollectionList = require('../../../../api/v1/collections/GetUserCollectionList');
const {
  mockGetDefaultUserCollectionList,
  getGetDefaultUserCollectionList,
} = require('../../../_TestMocks_/CollectionUtilsConstants');

const collection = jest.mock('../../../../models/collection');

test('Should call static method for get collection list', async () => {
  jest
    .spyOn(GetUserCollectionList.prototype, 'authorize')
    .mockReturnValueOnce(true);
  const result = GetUserCollectionList.create(
    mockGetDefaultUserCollectionList,
    'success',
    collection
  );
  expect(result.request).toEqual(mockGetDefaultUserCollectionList);
});

test('execute method of get collection list data', async () => {
  const getDefaultUserCollectionList = new GetUserCollectionList(
    mockGetDefaultUserCollectionList,
    'success, ok',
    collection
  );
  jest
    .spyOn(GetUserCollectionList.prototype, 'authorize')
    .mockReturnValueOnce(true);
  collection.findAndCountAll = jest.fn(() => {
    return getGetDefaultUserCollectionList;
  });
  const result = await getDefaultUserCollectionList.execute();
  expect(result.msgCode).toEqual('DATA_SUCCESS');
});

test('execute method with collection record not found', async () => {
  const getDefaultUserCollectionList = new GetUserCollectionList(
    mockGetDefaultUserCollectionList,
    'success, ok',
    collection
  );
  jest
    .spyOn(GetUserCollectionList.prototype, 'authorize')
    .mockReturnValueOnce(true);
  collection.findAndCountAll = jest.fn(() => {
    return false;
  });
  const result = await getDefaultUserCollectionList.execute();
  expect(result.msgCode).toEqual('NO_DATA_FOUND');
});

test('get collection list should throw exception', async () => {
  const getDefaultUserCollectionList = new GetUserCollectionList(
    mockGetDefaultUserCollectionList,
    'success, ok',
    collection
  );
  jest
    .spyOn(GetUserCollectionList.prototype, 'authorize')
    .mockReturnValueOnce(true);
  collection.findAndCountAll = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred while fetching collection list')
    );
  try {
    await getDefaultUserCollectionList.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred while fetching collection list');
  }
});
