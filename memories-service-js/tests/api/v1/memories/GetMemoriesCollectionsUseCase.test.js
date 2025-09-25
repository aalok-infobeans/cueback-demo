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

const GetMemoriesCollectionsUseCase = require('../../../../api/v1/memories/GetMemoriesCollectionsUseCase');

jest.mock('../../../../core/collectionUtils', () => {
  return {
    mapCollectionMemoriesResData: jest.fn().mockReturnValue(true),
  };
});
const {
  mockGetCollectionMemoriesResponse,
  mockGetMemoriesCollectionRequest,
} = require('../../../_TestMocks_/CollectionUtilsConstants');

const memory = jest.mock('../../../../models/memoryintocollection');

test('Should call static method for removing collection', async () => {
  const getMemoriesCollectionsUseCase = GetMemoriesCollectionsUseCase.create(
    mockGetMemoriesCollectionRequest,
    'success',
    memory
  );
  expect(getMemoriesCollectionsUseCase.request).toEqual(
    mockGetMemoriesCollectionRequest
  );
});

test('execute method of get memories collection data', async () => {
  const getMemoriesCollectionUseCase = new GetMemoriesCollectionsUseCase(
    mockGetMemoriesCollectionRequest,
    'success',
    memory
  );
  jest
    .spyOn(GetMemoriesCollectionsUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  memory.findAndCountAll = jest.fn(() => {
    return mockGetCollectionMemoriesResponse;
  });
  const result = await getMemoriesCollectionUseCase.execute();
  expect(result.msgCode).toEqual('RECORD_NOT_FOUND');
});

test('execute method of get memories collection data with memory not found', async () => {
  const getMemoriesCollectionUseCase = new GetMemoriesCollectionsUseCase(
    mockGetMemoriesCollectionRequest,
    'success',
    memory
  );
  jest
    .spyOn(GetMemoriesCollectionsUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  memory.findAndCountAll = jest.fn(() => {
    return {
      rows: [],
      count: 1,
    };
  });
  const result = await getMemoriesCollectionUseCase.execute();
  expect(result.msgCode).toEqual('RECORD_NOT_FOUND');
});

test('get memories from collection should throw exception', async () => {
  const getMemoriesCollectionUseCase = new GetMemoriesCollectionsUseCase(
    mockGetMemoriesCollectionRequest,
    'success',
    memory
  );
  jest
    .spyOn(GetMemoriesCollectionsUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  memory.findAndCountAll = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred while fetching memory from collection')
    );
  try {
    await getMemoriesCollectionUseCase.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred while fetching memory from collection'
    );
  }
});
