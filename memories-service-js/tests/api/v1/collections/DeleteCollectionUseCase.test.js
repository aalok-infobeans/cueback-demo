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

const DeleteCollectionUseCase = require('../../../../api/v1/collections/DeleteCollectionUseCase');
const {
  mockDeleteCollectionRequest,
} = require('../../../_TestMocks_/CollectionUtilsConstants');

const collection = jest.mock('../../../../models/collection');
const memoryIntoCollection = jest.mock(
  '../../../../models/memoryintocollection'
);
const memoryShare = jest.mock('../../../../models/memoryshare');
const collectionShare = jest.mock('../../../../models/collectionshare');

const deleteCollectionUseCase = new DeleteCollectionUseCase(
  mockDeleteCollectionRequest,
  'success, ok',
  collection,
  memoryIntoCollection,
  memoryShare,
  collectionShare
);

test('Should call static method for delete collection', async () => {
  const result = DeleteCollectionUseCase.create(
    mockDeleteCollectionRequest,
    'success',
    collection,
    memoryIntoCollection,
    memoryShare,
    collectionShare
  );
  expect(result.request).toEqual(mockDeleteCollectionRequest);
});

test('execute method of delete collection data', async () => {
  jest
    .spyOn(DeleteCollectionUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(DeleteCollectionUseCase.prototype, 'checkCollectionExist')
    .mockReturnValue(true);
  jest
    .spyOn(DeleteCollectionUseCase.prototype, 'isDefaultCollection')
    .mockReturnValue(true);
  jest
    .spyOn(DeleteCollectionUseCase.prototype, 'isRecentlyDeletedCollection')
    .mockReturnValue(true);
  jest
    .spyOn(DeleteCollectionUseCase.prototype, 'findMemoriesByCollectionId')
    .mockReturnValue(true);
  jest
    .spyOn(DeleteCollectionUseCase.prototype, 'findUserByCollectionId')
    .mockReturnValue(true);
  const result = await deleteCollectionUseCase.execute();
  expect(result.msgCode).toEqual('COLLECTION_DELETED');
});

test('findMemoriesByCollectionId method of delete collection', async () => {
  jest
    .spyOn(DeleteCollectionUseCase.prototype, 'authorize')
    .mockReturnValue(true);
  memoryIntoCollection.findAll = jest.fn(() => {
    return true;
  });
  await deleteCollectionUseCase.findMemoriesByCollectionId();
});

test('findMemoriesByCollectionId Should throw error exception', async () => {
  memoryIntoCollection.findAll = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in findMemoriesByCollectionId')
    );
  try {
    await deleteCollectionUseCase.findMemoriesByCollectionId();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in findMemoriesByCollectionId');
  }
});

test('findUserByCollectionId method of delete collection', async () => {
  jest
    .spyOn(DeleteCollectionUseCase.prototype, 'authorize')
    .mockReturnValue(true);
  collectionShare.findAll = jest.fn(() => {
    return true;
  });
  await deleteCollectionUseCase.findUserByCollectionId();
});

test('findCollection method of delete collection', async () => {
  jest
    .spyOn(DeleteCollectionUseCase.prototype, 'authorize')
    .mockReturnValue(true);
  jest
    .spyOn(DeleteCollectionUseCase.prototype, 'isDefaultCollection')
    .mockReturnValue(true);
  collection.findOne = jest.fn(() => {
    return {
      is_deleted: false,
    };
  });
  await deleteCollectionUseCase.findCollection();
});

test('isDefaultCollection method of delete collection', async () => {
  jest
    .spyOn(DeleteCollectionUseCase.prototype, 'authorize')
    .mockReturnValue(true);
  collection.findOne = jest.fn(() => {
    return true;
  });
  await deleteCollectionUseCase.isDefaultCollection();
});

test('isDefaultCollection Should throw error exception', async () => {
  collection.findOne = jest
    .fn()
    .mockRejectedValueOnce(new Error('Error occurred in isDefaultCollection'));
  try {
    await deleteCollectionUseCase.isDefaultCollection();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in isDefaultCollection');
  }
});

test('isRecentlyDeletedCollection method of delete collection', async () => {
  jest
    .spyOn(DeleteCollectionUseCase.prototype, 'authorize')
    .mockReturnValue(true);
  collection.findOne = jest.fn(() => {
    return true;
  });
  await deleteCollectionUseCase.isRecentlyDeletedCollection(true);
});

test('getSoftDeletedCollection method of delete collection', async () => {
  jest
    .spyOn(DeleteCollectionUseCase.prototype, 'authorize')
    .mockReturnValue(true);
  collection.findAll = jest.fn(() => {
    return true;
  });
  await deleteCollectionUseCase.getSoftDeletedCollection(true);
});

test('getSoftDeletedCollection Should throw error exception', async () => {
  collection.findAll = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in getSoftDeletedCollection')
    );
  try {
    await deleteCollectionUseCase.getSoftDeletedCollection();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in getSoftDeletedCollection');
  }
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

test('checkCollectionExist method of delete collection with collection not found', async () => {
  jest
    .spyOn(DeleteCollectionUseCase.prototype, 'authorize')
    .mockReturnValue(true);
  collection.findOne = jest.fn(() => {
    return {
      is_deleted: true,
    };
  });
  await deleteCollectionUseCase.checkCollectionExist();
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

test('softDeleteCollection method of delete collection', async () => {
  jest
    .spyOn(DeleteCollectionUseCase.prototype, 'authorize')
    .mockReturnValue(true);
  collection.update = jest.fn(() => {
    return true;
  });
  await deleteCollectionUseCase.softDeleteCollection();
});

test('hardDeleteCollection method of delete collection', async () => {
  jest
    .spyOn(DeleteCollectionUseCase.prototype, 'authorize')
    .mockReturnValue(true);
  collection.destroy = jest.fn(() => {
    return true;
  });
  await deleteCollectionUseCase.hardDeleteCollection();
});

test('hardDeleteCollection Should throw error exception', async () => {
  collection.destroy = jest
    .fn()
    .mockRejectedValueOnce(new Error('Error occurred in hardDeleteCollection'));
  try {
    await deleteCollectionUseCase.hardDeleteCollection();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in hardDeleteCollection');
  }
});

test('should throw error softDeleteCollection method of delete collection', async () => {
  jest
    .spyOn(DeleteCollectionUseCase.prototype, 'authorize')
    .mockReturnValue(true);
  collection.update = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred while update collection in delete collection')
    );
  try {
    await deleteCollectionUseCase.softDeleteCollection();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred while update collection in delete collection'
    );
  }
});

test('softDeleteMemoryIntoCollection method of delete collection', async () => {
  jest
    .spyOn(DeleteCollectionUseCase.prototype, 'authorize')
    .mockReturnValue(true);
  memoryIntoCollection.update = jest.fn(() => {
    return true;
  });
  await deleteCollectionUseCase.softDeleteMemoryIntoCollection();
});

test('hardDeleteMemoryIntoCollection method of delete collection', async () => {
  jest
    .spyOn(DeleteCollectionUseCase.prototype, 'authorize')
    .mockReturnValue(true);
  memoryIntoCollection.destroy = jest.fn(() => {
    return true;
  });
  await deleteCollectionUseCase.hardDeleteMemoryIntoCollection();
});

test('hardDeleteMemoryIntoCollection Should throw error exception', async () => {
  memoryIntoCollection.destroy = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in hardDeleteMemoryIntoCollection')
    );
  try {
    await deleteCollectionUseCase.hardDeleteMemoryIntoCollection();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred in hardDeleteMemoryIntoCollection'
    );
  }
});

test('should throw error softDeleteMemoryIntoCollection method of delete collection', async () => {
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
    await deleteCollectionUseCase.softDeleteMemoryIntoCollection();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred while update in memory collection in delete collection'
    );
  }
});

test('hardDeleteSharedMemoryRecord method of delete collection', async () => {
  jest
    .spyOn(DeleteCollectionUseCase.prototype, 'authorize')
    .mockReturnValue(true);
  memoryShare.destroy = jest.fn(() => {
    return true;
  });
  await deleteCollectionUseCase.hardDeleteSharedMemoryRecord();
});

test('hardDeleteSharedMemoryRecord Should throw error exception', async () => {
  memoryShare.destroy = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in hardDeleteSharedMemoryRecord')
    );
  try {
    await deleteCollectionUseCase.hardDeleteSharedMemoryRecord();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in hardDeleteSharedMemoryRecord');
  }
});

test('hardDeleteSharedCollectionRecord method of delete collection', async () => {
  jest
    .spyOn(DeleteCollectionUseCase.prototype, 'authorize')
    .mockReturnValue(true);
  collectionShare.destroy = jest.fn(() => {
    return true;
  });
  await deleteCollectionUseCase.hardDeleteSharedCollectionRecord();
});

test('hardDeleteSharedCollectionRecord Should throw error exception', async () => {
  collectionShare.destroy = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in hardDeleteSharedCollectionRecord')
    );
  try {
    await deleteCollectionUseCase.hardDeleteSharedCollectionRecord();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred in hardDeleteSharedCollectionRecord'
    );
  }
});

test('softDeleteSharedMemoryRecord method of delete collection', async () => {
  jest
    .spyOn(DeleteCollectionUseCase.prototype, 'authorize')
    .mockReturnValue(true);
  memoryShare.update = jest.fn(() => {
    return true;
  });
  await deleteCollectionUseCase.softDeleteSharedMemoryRecord();
});

test('softDeleteSharedMemoryRecord Should throw error exception', async () => {
  memoryShare.update = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in softDeleteSharedMemoryRecord')
    );
  try {
    await deleteCollectionUseCase.softDeleteSharedMemoryRecord();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in softDeleteSharedMemoryRecord');
  }
});

test('softDeleteSharedCollectionRecord method of delete collection', async () => {
  jest
    .spyOn(DeleteCollectionUseCase.prototype, 'authorize')
    .mockReturnValue(true);
  memoryShare.update = jest.fn(() => {
    return true;
  });
  await deleteCollectionUseCase.softDeleteSharedCollectionRecord();
});

test('softDeleteSharedCollectionRecord Should throw error exception', async () => {
  memoryShare.update = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in softDeleteSharedCollectionRecord')
    );
  try {
    await deleteCollectionUseCase.softDeleteSharedCollectionRecord();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred in softDeleteSharedCollectionRecord'
    );
  }
});

test('findSharedCollectionDetails method of delete collection', async () => {
  jest
    .spyOn(DeleteCollectionUseCase.prototype, 'authorize')
    .mockReturnValue(true);
  collection.findAll = jest.fn(() => {
    return true;
  });
  await deleteCollectionUseCase.findSharedCollectionDetails();
});

test('findSharedCollectionDetails Should throw error exception', async () => {
  collection.findAll = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in findSharedCollectionDetails')
    );
  try {
    await deleteCollectionUseCase.findSharedCollectionDetails();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in findSharedCollectionDetails');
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
