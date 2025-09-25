jest.mock('../../../../models', () => {
  const mClient = {
    connect: jest.fn(),
    query: jest.fn(),
    end: jest.fn(),
  };
  return {
    Client: jest.fn(() => mClient),
    sequelize: {
      transaction: jest.fn().mockReturnValue({
        data: {},
        msgCode: 'COLLECTION_DELETED',
      }),
    },
  };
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

const DeleteCollectionUseCase = require('../../../../api/v1/admin/collections/DeleteCollectionUseCase');
const {
  mockDeleteCollectionRequest,
} = require('../../../_TestMocks_/CollectionUtilsConstants');

const collection = jest.mock('../../../../models/collection');
const memoryIntoCollection = jest.mock(
  '../../../../models/memoryintocollection'
);

const deleteCollectionUseCase = new DeleteCollectionUseCase(
  mockDeleteCollectionRequest,
  'success, ok',
  collection,
  memoryIntoCollection
);

test('Should call static method for delete collection', async () => {
  const result = DeleteCollectionUseCase.create(
    mockDeleteCollectionRequest,
    'success',
    collection,
    memoryIntoCollection
  );
  expect(result.request).toEqual(mockDeleteCollectionRequest);
});

test('execute method of delete collection data', async () => {
  jest
    .spyOn(DeleteCollectionUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  const result = await deleteCollectionUseCase.execute();
  expect(result.msgCode).toEqual('COLLECTION_DELETED');
});

test('findCollection method of delete collection', async () => {
  jest
    .spyOn(DeleteCollectionUseCase.prototype, 'authorize')
    .mockReturnValue(true);
  collection.findOne = jest.fn(() => {
    return {
      is_deleted: false,
    };
  });
  await deleteCollectionUseCase.findCollection();
});

test('findCollection method of delete collection with collection not found', async () => {
  jest
    .spyOn(DeleteCollectionUseCase.prototype, 'authorize')
    .mockReturnValue(true);
  collection.findOne = jest.fn(() => {
    return {
      is_deleted: true,
    };
  });
  await deleteCollectionUseCase.findCollection();
});

test('should throw error findCollection method of delete collection', async () => {
  jest
    .spyOn(DeleteCollectionUseCase.prototype, 'authorize')
    .mockReturnValue(true);
  collection.findOne = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred while find collection in delete collection')
    );
  try {
    await deleteCollectionUseCase.findCollection();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred while find collection in delete collection'
    );
  }
});

test('updateCollection method of delete collection', async () => {
  jest
    .spyOn(DeleteCollectionUseCase.prototype, 'authorize')
    .mockReturnValue(true);
  collection.update = jest.fn(() => {
    return true;
  });
  await deleteCollectionUseCase.updateCollection();
});

test('should throw error updateCollection method of delete collection', async () => {
  jest
    .spyOn(DeleteCollectionUseCase.prototype, 'authorize')
    .mockReturnValue(true);
  collection.update = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred while update collection in delete collection')
    );
  try {
    await deleteCollectionUseCase.updateCollection();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred while update collection in delete collection'
    );
  }
});

test('updateMemoryIntoCollection method of delete collection', async () => {
  jest
    .spyOn(DeleteCollectionUseCase.prototype, 'authorize')
    .mockReturnValue(true);
  memoryIntoCollection.update = jest.fn(() => {
    return true;
  });
  await deleteCollectionUseCase.updateMemoryIntoCollection();
});

test('should throw error updateMemoryIntoCollection method of delete collection', async () => {
  jest
    .spyOn(DeleteCollectionUseCase.prototype, 'authorize')
    .mockReturnValue(true);
  memoryIntoCollection.update = jest
    .fn()
    .mockRejectedValueOnce(
      new Error(
        'Error occurred while update in memory collection in delete collection'
      )
    );
  try {
    await deleteCollectionUseCase.updateMemoryIntoCollection();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred while update in memory collection in delete collection'
    );
  }
});

test('updateMessageCode method of delete collection with collection not found', async () => {
  jest
    .spyOn(DeleteCollectionUseCase.prototype, 'authorize')
    .mockReturnValue(true);
  const result = deleteCollectionUseCase.updateMessageCode();
  expect(result).toEqual('RECORD_NOT_FOUND');
});

test('updateMessageCode method of delete collection', async () => {
  jest
    .spyOn(DeleteCollectionUseCase.prototype, 'authorize')
    .mockReturnValue(true);
  const result = deleteCollectionUseCase.updateMessageCode(true, true, true);
  expect(result).toEqual('COLLECTION_DELETED');
});
