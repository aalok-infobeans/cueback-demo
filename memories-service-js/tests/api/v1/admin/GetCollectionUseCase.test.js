jest.mock('../../../../models', () => {
  const mClient = {
    connect: jest.fn(),
    query: jest.fn(),
    end: jest.fn(),
  };
  return { Client: jest.fn(() => mClient) };
});

jest.mock('../../../../services/redis/RedisClient', () => {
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
jest.mock('../../../../core/serviceCallUtils', () => {
  return jest.fn();
});

const GetCollectionUseCase = require('../../../../api/v1/admin/collections/GetCollectionUseCase');
const {
  mockGetCollectionRequest,
  getCollectionResponse,
} = require('../../../_TestMocks_/CollectionUtilsConstants');

const collection = jest.mock('../../../../models/collection');

test('Should call static method for get collection', async () => {
  jest
    .spyOn(GetCollectionUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  const result = GetCollectionUseCase.create(
    mockGetCollectionRequest,
    'success',
    collection
  );
  expect(result.request).toEqual(mockGetCollectionRequest);
});

test('execute method of get collection data', async () => {
  const getCollectionUseCase = new GetCollectionUseCase(
    mockGetCollectionRequest,
    'success, ok',
    collection
  );
  jest
    .spyOn(GetCollectionUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  collection.findAll = jest.fn(() => {
    return getCollectionResponse;
  });
  const result = await getCollectionUseCase.execute();
  expect(result.msgCode).toEqual('DATA_SUCCESS');
});

test('execute method with collection record not found', async () => {
  const getCollectionUseCase = new GetCollectionUseCase(
    mockGetCollectionRequest,
    'success, ok',
    collection
  );
  jest
    .spyOn(GetCollectionUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  collection.findAll = jest.fn(() => {
    return { msgCode: 'NOT_FOUND' };
  });
  const result = await getCollectionUseCase.execute();
  expect(result.msgCode).toEqual('RECORD_NOT_FOUND');
});

test('get collection should throw exception', async () => {
  const getCollectionUseCase = new GetCollectionUseCase(
    mockGetCollectionRequest,
    'success, ok',
    collection
  );
  jest
    .spyOn(GetCollectionUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  collection.findAll = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred while fetching collection details')
    );
  try {
    await getCollectionUseCase.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred while fetching collection details'
    );
  }
});
