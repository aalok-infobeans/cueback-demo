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

const AddMemoryToCollectionUseCase = require('../../../../api/v1/memories/AddMemoryToCollectionUseCase');
const {
  mockAddMemoryToCollectionRequest,
} = require('../../../_TestMocks_/MemoryUtilsConstants');

const collection = jest.mock('../../../../models/collection');
const memory = jest.mock('../../../../models/memory');
const memoryIntoCollection = jest.mock(
  '../../../../models/memoryintocollection'
);

test('Should call static method for creating collection', async () => {
  const result = AddMemoryToCollectionUseCase.create(
    mockAddMemoryToCollectionRequest,
    'success',
    memory,
    collection,
    memoryIntoCollection
  );
  expect(result.request).toEqual(mockAddMemoryToCollectionRequest);
});

test('Successful Add memory to collection in database with memory already exists', async () => {
  const addMemoryToCollectionUseCase = new AddMemoryToCollectionUseCase(
    mockAddMemoryToCollectionRequest,
    'success',
    memory,
    collection,
    memoryIntoCollection
  );
  jest
    .spyOn(AddMemoryToCollectionUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  memory.findOne = jest.fn(() => {
    return true;
  });
  collection.findAll = jest.fn(() => {
    return [5, 7];
  });
  const result = await addMemoryToCollectionUseCase.execute();
  expect(result.msgCode).toEqual('MEMORY_COLLECTION_RECORD_ALREADY_EXISTS');
});

test('Successful Add memory to collection in database with memory not exists', async () => {
  const addMemoryToCollectionUseCase = new AddMemoryToCollectionUseCase(
    mockAddMemoryToCollectionRequest,
    'success',
    memory,
    collection,
    memoryIntoCollection
  );

  jest
    .spyOn(AddMemoryToCollectionUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  memory.findOne = jest.fn(() => {
    return true;
  });
  collection.findAll = jest.fn(() => {
    return [5, 7];
  });
  memoryIntoCollection.findOne = jest.fn(() => {
    return false;
  });
  const result = await addMemoryToCollectionUseCase.execute();
  expect(result.msgCode).toEqual('MEMORY_NOT_FOUND');
});

test('Should throw exception while adding memory to collection', async () => {
  const addMemoryToCollectionUseCase = new AddMemoryToCollectionUseCase(
    mockAddMemoryToCollectionRequest,
    'success',
    memory,
    collection,
    memoryIntoCollection
  );

  jest
    .spyOn(AddMemoryToCollectionUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  memory.findOne = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Adding memory to collection in DB failed')
    );
  collection.findAll = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Adding memory to collection in DB failed')
    );

  try {
    await addMemoryToCollectionUseCase.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Adding memory to collection in DB failed');
  }
});
