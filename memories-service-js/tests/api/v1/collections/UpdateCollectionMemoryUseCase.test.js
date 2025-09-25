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
        collection: [{ collectionID: 12 }],
        msgCode: 'COLLECTION_UPDATED',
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

const UpdateCollectionMemoryUseCase = require('../../../../api/v1/collections/UpdateCollectionMemoryUseCase');
const {
  mockUpdateCollectionRequest,
  mockUpdateCollectionResponse,
} = require('../../../_TestMocks_/CollectionUtilsConstants');

const collection = jest.mock('../../../../models/collection');
const memoryintocollection = jest.mock(
  '../../../../models/memoryintocollection'
);
const memory = jest.mock('../../../../models/memory');

jest.mock('../../../../core/collectionUtils', () => {
  return {
    mapData: jest.fn().mockReturnValue({
      name: 'Workspace',
      parent_id: 18,
      isDefault: true,
      user_id: '506e4f2d-0da7-493f-82ca-00f123c57368',
    }),
    mapResponseData: jest.fn().mockReturnValue({
      collectionID: '1',
      name: 'Workspace',
      userID: '506e4f2d-0da7-493f-82ca-00f123c57368',
      parentID: 18,
      createdAt: '2022-09-11T12:42:59.095Z',
      updatedAt: '2022-09-11T12:42:59.095Z',
      isDefault: true,
    }),
  };
});

jest.mock('../../../../core/memoryUtils', () => {
  return {
    createCollectionMemoryObject: jest.fn().mockReturnValue({
      collection_id: 1,
      memory_id: 1,
    }),
  };
});

test('Should call static method of get collection memories', async () => {
  const result = UpdateCollectionMemoryUseCase.create(
    mockUpdateCollectionRequest,
    'success',
    collection,
    memoryintocollection,
    memory
  );
  expect(result.request).toEqual(mockUpdateCollectionRequest);
});

test('Update collection in database', async () => {
  const updateCollectionUseCase = new UpdateCollectionMemoryUseCase(
    mockUpdateCollectionRequest,
    'success, ok',
    collection,
    memoryintocollection,
    memory
  );

  jest
    .spyOn(UpdateCollectionMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(
      UpdateCollectionMemoryUseCase.prototype,
      'checkSystemDefaultCollection'
    )
    .mockReturnValueOnce(true);

  collection.update = jest.fn(() => {
    return [1];
  });
  collection.findByPk = jest.fn(() => {
    return true;
  });

  collection.findOne = jest.fn(() => {
    return mockUpdateCollectionResponse;
  });

  const result = await updateCollectionUseCase.execute();
  expect(result.msgCode).toEqual('COLLECTION_UPDATED');
});

test('Should throw exception for Update collection', async () => {
  const updateCollectionUseCase = new UpdateCollectionMemoryUseCase(
    mockUpdateCollectionRequest,
    'success, ok',
    collection,
    memoryintocollection,
    memory
  );

  jest
    .spyOn(UpdateCollectionMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  collection.update = jest
    .fn()
    .mockRejectedValueOnce(new Error('Error occurred in updateCollection'));

  try {
    await updateCollectionUseCase.updateCollection();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in updateCollection');
  }
});

test('Should throw exception for checkSystemDefaultCollection', async () => {
  const updateCollectionUseCase = new UpdateCollectionMemoryUseCase(
    mockUpdateCollectionRequest,
    'success, ok',
    collection,
    memoryintocollection,
    memory
  );

  jest
    .spyOn(UpdateCollectionMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  collection.update = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in checkSystemDefaultCollection')
    );
  updateCollectionUseCase.request.t = jest.fn(() => {
    return 'Error occurred in checkSystemDefaultCollection';
  });
  try {
    await updateCollectionUseCase.checkSystemDefaultCollection();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in checkSystemDefaultCollection');
  }
});

test('Should throw exception for addUpdateMemoryToCollections', async () => {
  const updateCollectionUseCase = new UpdateCollectionMemoryUseCase(
    mockUpdateCollectionRequest,
    'success, ok',
    collection,
    memoryintocollection,
    memory
  );
  jest
    .spyOn(UpdateCollectionMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  memoryintocollection.destroy = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in addUpdateMemoryToCollections')
    );
  updateCollectionUseCase.request.t = jest.fn(() => {
    return 'Error occurred in addUpdateMemoryToCollections';
  });
  try {
    await updateCollectionUseCase.addUpdateMemoryToCollections();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in addUpdateMemoryToCollections');
  }
});

test('Should throw exception for findMemoriesByUserID', async () => {
  const updateCollectionUseCase = new UpdateCollectionMemoryUseCase(
    mockUpdateCollectionRequest,
    'success, ok',
    collection,
    memoryintocollection,
    memory
  );
  jest
    .spyOn(UpdateCollectionMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  memory.findAll = jest
    .fn()
    .mockRejectedValueOnce(new Error('Error occurred in findMemoriesByUserID'));
  try {
    await updateCollectionUseCase.findMemoriesByUserID();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in findMemoriesByUserID');
  }
});

test('Should throw exception for Update collection in database', async () => {
  const updateCollectionUseCase = new UpdateCollectionMemoryUseCase(
    mockUpdateCollectionRequest,
    'success, ok',
    collection,
    memoryintocollection,
    memory
  );

  jest
    .spyOn(UpdateCollectionMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(
      UpdateCollectionMemoryUseCase.prototype,
      'checkSystemDefaultCollection'
    )
    .mockReturnValueOnce('Error occurred while updating collection details');
  jest
    .spyOn(UpdateCollectionMemoryUseCase.prototype, 'updateCollection')
    .mockReturnValueOnce('Error occurred while updating collection details');
  jest
    .spyOn(
      UpdateCollectionMemoryUseCase.prototype,
      'addUpdateMemoryToCollections'
    )
    .mockReturnValueOnce('Error occurred while updating collection details');
  try {
    await updateCollectionUseCase.execute(false);
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred while updating collection details'
    );
  }
});
