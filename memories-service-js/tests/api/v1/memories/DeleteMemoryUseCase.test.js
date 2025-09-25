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
        msgCode: 'MEMORY_DELETED',
      }),
    },
  };
});

jest.mock('../../../../core/serviceCallUtils', () => {
  return {
    callMediaService: jest.fn().mockReturnValue({
      message: 'SUCCESS',
      code: 200,
    }),
  };
});

const memorycollaborator = jest.mock('../../../../models/memorycollaborator');
const memory = jest.mock('../../../../models/memory');
const memorywhoelsewasthere = jest.mock(
  '../../../../models/memorywhoelsewasthere'
);
const memoryshare = jest.mock('../../../../models/memoryshare');
const memoryintocollection = jest.mock(
  '../../../../models/memoryintocollection'
);
const collection = jest.mock('../../../../models/collection');
jest.mock('../../../../services/redis/RedisClient', () => {
  return jest.fn();
});
const memorytag = jest.mock('../../../../models/memorytag');
jest.mock('../../../../config/config', () => {
  return { envData: { CACHE_PREFIX: 'MSM' } };
});

const DeleteMemoryUseCase = require('../../../../api/v1/memories/DeleteMemoryUseCase');
const {
  mockDeleteMemoryRequest,
} = require('../../../_TestMocks_/MemoryUtilsConstants');
const {
  mockRecentlyDeletedCollection,
} = require('../../../_TestMocks_/CollectionUtilsConstants');

const deleteMemoryUseCase = new DeleteMemoryUseCase(
  mockDeleteMemoryRequest,
  'success',
  memory,
  memoryshare,
  memorywhoelsewasthere,
  memorycollaborator,
  memoryintocollection,
  memorytag,
  collection
);

test('Should call static method for deleting collection', async () => {
  const result = DeleteMemoryUseCase.create(
    mockDeleteMemoryRequest,
    'success',
    memory
  );
  expect(result.request).toEqual(mockDeleteMemoryRequest);
});

test('Should throw exception while deleting memory', async () => {
  jest
    .spyOn(DeleteMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  memory.destroy = jest
    .fn()
    .mockRejectedValueOnce(new Error('Deleting memory failed'));

  try {
    await deleteMemoryUseCase.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Deleting memory failed');
  }
});

test('findMemory method of delete memory use case', async () => {
  jest
    .spyOn(DeleteMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  memory.findOne = jest.fn(() => {
    return true;
  });

  await deleteMemoryUseCase.findMemory();
  expect(memory.findOne).toHaveBeenCalled();
});

test('Should throw exception for findMemory method of delete memory use case', async () => {
  jest
    .spyOn(DeleteMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  memory.findOne = jest
    .fn()
    .mockRejectedValueOnce(new Error('Find memory in DB failed'));

  try {
    await deleteMemoryUseCase.findMemory();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Find memory in DB failed');
  }
});

test('updateMemoryForDelete method of delete memory use case', async () => {
  jest
    .spyOn(DeleteMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  memory.update = jest.fn(() => {
    return [1];
  });

  await deleteMemoryUseCase.updateMemoryForDelete();
  expect(memory.update).toHaveBeenCalled();
});

test('Should throw exception for updateMemoryForDelete method of delete memory use case', async () => {
  jest
    .spyOn(DeleteMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  memory.update = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('update memory for soft delete in DB failed')
    );

  try {
    await deleteMemoryUseCase.updateMemoryForDelete();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('update memory for soft delete in DB failed');
  }
});

test('deleteMemoryForShare method of delete memory use case', async () => {
  jest
    .spyOn(DeleteMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  memoryshare.destroy = jest.fn(() => {
    return true;
  });

  await deleteMemoryUseCase.deleteMemoryForShare();
  expect(memory.destroy).toHaveBeenCalled();
});

test('Should throw exception for deleteMemoryForShare method of delete memory use case', async () => {
  jest
    .spyOn(DeleteMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  memoryshare.destroy = jest
    .fn()
    .mockRejectedValueOnce(new Error('delete memory share in DB failed'));

  try {
    await deleteMemoryUseCase.deleteMemoryForShare();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('delete memory share in DB failed');
  }
});

test('deleteMemoryWhoElseWasThere method of delete memory use case', async () => {
  jest
    .spyOn(DeleteMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  memorywhoelsewasthere.update = jest.fn(() => {
    return true;
  });

  await deleteMemoryUseCase.deleteMemoryWhoElseWasThere();
  expect(memorywhoelsewasthere.update).toHaveBeenCalled();
});

test('Should throw exception for deleteMemoryWhoElseWasThere method of delete memory use case', async () => {
  jest
    .spyOn(DeleteMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  memorywhoelsewasthere.update = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('delete memory for memory who else was there in DB failed')
    );

  try {
    await deleteMemoryUseCase.deleteMemoryWhoElseWasThere();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'delete memory for memory who else was there in DB failed'
    );
  }
});

test('deleteMemoryCollaborators method of delete memory use case', async () => {
  jest
    .spyOn(DeleteMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  memorycollaborator.update = jest.fn(() => {
    return true;
  });

  await deleteMemoryUseCase.deleteMemoryCollaborators();
  expect(memorycollaborator.update).toHaveBeenCalled();
});

test('Should throw exception for deleteMemoryCollaborators method of delete memory use case', async () => {
  jest
    .spyOn(DeleteMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  memorycollaborator.update = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('delete memory for memory collaborator in DB failed')
    );

  try {
    await deleteMemoryUseCase.deleteMemoryCollaborators();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'delete memory for memory collaborator in DB failed'
    );
  }
});

test('deleteMemoryToCollections method of delete memory use case', async () => {
  jest
    .spyOn(DeleteMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  memoryintocollection.update = jest.fn(() => {
    return true;
  });
  collection.findOne = jest.fn(() => {
    return mockRecentlyDeletedCollection;
  });
  memoryintocollection.create = jest.fn(() => {
    return true;
  });

  await deleteMemoryUseCase.deleteMemoryToCollections();
  expect(memoryintocollection.update).toHaveBeenCalled();
});

test('Should throw exception for deleteMemoryToCollections method of delete memory use case', async () => {
  jest
    .spyOn(DeleteMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  memoryintocollection.update = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('delete memory for memory into collection in DB failed')
    );

  try {
    await deleteMemoryUseCase.deleteMemoryToCollections();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'delete memory for memory into collection in DB failed'
    );
  }
});

test('deleteMemoryTags method of delete memory use case', async () => {
  jest
    .spyOn(DeleteMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  memorytag.update = jest.fn(() => {
    return true;
  });

  await deleteMemoryUseCase.deleteMemoryTags();
  expect(memorytag.update).toHaveBeenCalled();
});

test('Should throw exception for deleteMemoryTags method of delete memory use case', async () => {
  jest
    .spyOn(DeleteMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  memorytag.update = jest
    .fn()
    .mockRejectedValueOnce(new Error('delete memory tag in DB failed'));

  try {
    await deleteMemoryUseCase.deleteMemoryTags();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('delete memory tag in DB failed');
  }
});

test('callDeleteMediaService method of delete memory use case', async () => {
  jest
    .spyOn(DeleteMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  await deleteMemoryUseCase.callDeleteMediaService();
});

test('Should throw exception for callDeleteMediaService method of delete memory use case', async () => {
  jest
    .spyOn(DeleteMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  try {
    await deleteMemoryUseCase.callDeleteMediaService(false);
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occured in callDeleteMediaService');
  }
});
