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

const RemoveMemoryFromCollectionUseCase = require('../../../../api/v1/memories/RemoveMemoryFromCollectionUseCase');
const {
  mockRemoveMemoryToCollectionRequest,
} = require('../../../_TestMocks_/MemoryUtilsConstants');

const collection = jest.mock('../../../../models/collection');
const memory = jest.mock('../../../../models/memory');
const memoryIntoCollection = jest.mock(
  '../../../../models/memoryintocollection'
);

test('Should call static method for removing collection', async () => {
  const removeMemoryFromCollection = RemoveMemoryFromCollectionUseCase.create(
    mockRemoveMemoryToCollectionRequest,
    'success',
    memory,
    collection,
    memoryIntoCollection
  );
  expect(removeMemoryFromCollection.request).toEqual(
    mockRemoveMemoryToCollectionRequest
  );
});

test('Successful Remove memory from collection', async () => {
  const removeMemoryFromCollection = new RemoveMemoryFromCollectionUseCase(
    mockRemoveMemoryToCollectionRequest,
    'success',
    memory,
    collection,
    memoryIntoCollection
  );
  jest
    .spyOn(RemoveMemoryFromCollectionUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  memoryIntoCollection.destroy = jest.fn(() => {
    return true;
  });
  const result = await removeMemoryFromCollection.execute();
  expect(result.msgCode).toEqual('MEMORY_REMOVED_FROM_COLLECTION');
});

test('Should test remove memory from collection with memory not exists', async () => {
  const removeMemoryFromCollection = new RemoveMemoryFromCollectionUseCase(
    mockRemoveMemoryToCollectionRequest,
    'success',
    memory,
    collection,
    memoryIntoCollection
  );

  jest
    .spyOn(RemoveMemoryFromCollectionUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  memoryIntoCollection.destroy = jest.fn(() => {
    return false;
  });
  const result = await removeMemoryFromCollection.execute();
  expect(result.msgCode).toEqual('RECORD_NOT_FOUND');
});

test('Should throw exception for removing memory from collection', async () => {
  const removeMemoryFromCollection = new RemoveMemoryFromCollectionUseCase(
    mockRemoveMemoryToCollectionRequest,
    'success',
    memory,
    collection,
    memoryIntoCollection
  );
  jest
    .spyOn(RemoveMemoryFromCollectionUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  memoryIntoCollection.destroy = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Deleting memory to collection in DB failed')
    );
  try {
    await removeMemoryFromCollection.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Deleting memory to collection in DB failed');
  }
});
