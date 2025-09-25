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
jest.mock('../../../../config/config', () => {
  return {
    envData: {
      HASH_CUSTOM_ALLOWED_CODE: 'jkl1234567890xyz',
      HASH_CODE_LENGTH: 10,
    },
  };
});

const GetCollectionMemoriesCollectionsUseCase = require('../../../../api/v1/collections/GetCollectionMemoriesUseCase');
const {
  mockGetMemoriesCollectionRequest,
  mockGetCollectionMemoriesResponse,
  mockRecentlyDeletedCollection,
} = require('../../../_TestMocks_/CollectionUtilsConstants');

const memoryIntoCollection = jest.mock(
  '../../../../models/memoryintocollection'
);
const collection = jest.mock('../../../../models/collection');

test('Should call static method of get collection memories', async () => {
  const result = GetCollectionMemoriesCollectionsUseCase.create(
    mockGetMemoriesCollectionRequest,
    'success',
    memoryIntoCollection,
    collection
  );
  expect(result.request).toEqual(mockGetMemoriesCollectionRequest);
});

test('execute method of get collection memories data', async () => {
  const getMemoriesCollection = new GetCollectionMemoriesCollectionsUseCase(
    mockGetMemoriesCollectionRequest,
    'success, ok',
    memoryIntoCollection,
    collection
  );
  jest
    .spyOn(GetCollectionMemoriesCollectionsUseCase.prototype, 'validate')
    .mockReturnValueOnce(true);
  jest
    .spyOn(GetCollectionMemoriesCollectionsUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  memoryIntoCollection.findAndCountAll = jest.fn(() => {
    return mockGetCollectionMemoriesResponse;
  });
  collection.findOne = jest.fn(() => {
    return mockRecentlyDeletedCollection;
  });
  collection.findAll = jest.fn(() => {
    return true;
  });
  const result = await getMemoriesCollection.execute();
  expect(result.msgCode).toEqual('DATA_SUCCESS');
});

test('execute method of get empty collection memories data', async () => {
  const getMemoriesCollection = new GetCollectionMemoriesCollectionsUseCase(
    mockGetMemoriesCollectionRequest,
    'success, ok',
    memoryIntoCollection,
    collection
  );
  jest
    .spyOn(GetCollectionMemoriesCollectionsUseCase.prototype, 'validate')
    .mockReturnValueOnce(true);
  jest
    .spyOn(GetCollectionMemoriesCollectionsUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  memoryIntoCollection.findAndCountAll = jest.fn(() => {
    return {
      rows: [],
      count: 1,
    };
  });
  collection.findOne = jest.fn(() => {
    return mockRecentlyDeletedCollection;
  });
  collection.findAll = jest.fn(() => {
    return true;
  });
  const result = await getMemoriesCollection.execute();
  expect(result.msgCode).toEqual('DATA_SUCCESS');
});

test('get memories collection should throw exception', async () => {
  const getMemoriesCollection = new GetCollectionMemoriesCollectionsUseCase(
    mockGetMemoriesCollectionRequest,
    'success, ok',
    memoryIntoCollection,
    collection
  );
  jest
    .spyOn(GetCollectionMemoriesCollectionsUseCase.prototype, 'validate')
    .mockReturnValueOnce(true);
  jest
    .spyOn(GetCollectionMemoriesCollectionsUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  collection.findOne = jest.fn(() => {
    return mockRecentlyDeletedCollection;
  });
  collection.findAll = jest.fn(() => {
    return true;
  });
  memoryIntoCollection.findAndCountAll = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred while fetching memory collection details')
    );
  try {
    await getMemoriesCollection.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred while fetching memory collection details'
    );
  }
});
