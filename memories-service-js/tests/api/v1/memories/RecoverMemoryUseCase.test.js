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
        msgCode: 'MEMORY_RECOVERED',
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

const RecoverMemoryUseCase = require('../../../../api/v1/memories/RecoverMemoryUseCase');
const {
  mockRecoverMemoryRequest,
} = require('../../../_TestMocks_/MemoryUtilsConstants');
// const {
//   mockRecentlyDeletedCollection,
// } = require('../../../_TestMocks_/CollectionUtilsConstants');

const recoverMemoryUseCase = new RecoverMemoryUseCase(
  mockRecoverMemoryRequest,
  'success',
  memory,
  memoryshare,
  memorywhoelsewasthere,
  memorycollaborator,
  memoryintocollection,
  memorytag,
  collection
);

test('Should call static method for recover memory', async () => {
  const result = RecoverMemoryUseCase.create(
    mockRecoverMemoryRequest,
    'success',
    memory
  );
  expect(result.request).toEqual(mockRecoverMemoryRequest);
});

test('execute method of recover memory use case', async () => {
  jest
    .spyOn(RecoverMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(RecoverMemoryUseCase.prototype, 'validate')
    .mockReturnValueOnce(true);

  const result = await recoverMemoryUseCase.execute();
  expect(result.msgCode).toEqual('MEMORY_RECOVERED');
});

test('Should throw exception while recover memory failed', async () => {
  jest
    .spyOn(RecoverMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  try {
    await recoverMemoryUseCase.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Recover memory failed');
  }
});

test('Should throw exception for findMemory method of recover memory use case', async () => {
  jest
    .spyOn(RecoverMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  memory.findOne = jest
    .fn()
    .mockRejectedValueOnce(new Error('Find memory in DB failed'));

  try {
    await recoverMemoryUseCase.findMemory();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Find memory in DB failed');
  }
});

test('updateMemoryToRecover method of recover memory use case', async () => {
  jest
    .spyOn(RecoverMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  memory.update = jest.fn(() => {
    return [1];
  });

  await recoverMemoryUseCase.updateMemoryToRecover();
  expect(memory.update).toHaveBeenCalled();
});

test('Should throw exception for updateMemoryToRecover method of recover memory use case', async () => {
  jest
    .spyOn(RecoverMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  memory.update = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('update memory as draft status in DB failed')
    );

  try {
    await recoverMemoryUseCase.updateMemoryToRecover();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('update memory as draft status in DB failed');
  }
});

test('recoverMemoryForShare method of recover memory use case', async () => {
  jest
    .spyOn(RecoverMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  memoryshare.update = jest.fn(() => {
    return true;
  });

  await recoverMemoryUseCase.recoverMemoryForShare();
  expect(memory.update).toHaveBeenCalled();
});

test('Should throw exception for recoverMemoryForShare method of recover memory use case', async () => {
  jest
    .spyOn(RecoverMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  memoryshare.update = jest
    .fn()
    .mockRejectedValueOnce(new Error('recover memory share in DB failed'));

  try {
    await recoverMemoryUseCase.recoverMemoryForShare();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('recover memory share in DB failed');
  }
});

test('recoverMemoryWhoElseWasThere method of recover memory use case', async () => {
  jest
    .spyOn(RecoverMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  memorywhoelsewasthere.update = jest.fn(() => {
    return true;
  });

  await recoverMemoryUseCase.recoverMemoryWhoElseWasThere();
  expect(memorywhoelsewasthere.update).toHaveBeenCalled();
});

test('Should throw exception for recoverMemoryWhoElseWasThere method of recover memory use case', async () => {
  jest
    .spyOn(RecoverMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  memorywhoelsewasthere.update = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('recover memory for memory who else was there in DB failed')
    );

  try {
    await recoverMemoryUseCase.recoverMemoryWhoElseWasThere();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'recover memory for memory who else was there in DB failed'
    );
  }
});

test('recoverMemoryCollaborators method of recover memory use case', async () => {
  jest
    .spyOn(RecoverMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  memorycollaborator.update = jest.fn(() => {
    return true;
  });

  await recoverMemoryUseCase.recoverMemoryCollaborators();
  expect(memorycollaborator.update).toHaveBeenCalled();
});

test('Should throw exception for recoverMemoryCollaborators method of recover memory use case', async () => {
  jest
    .spyOn(RecoverMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  memorycollaborator.update = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('recover memory for memory collaborator in DB failed')
    );

  try {
    await recoverMemoryUseCase.recoverMemoryCollaborators();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'recover memory for memory collaborator in DB failed'
    );
  }
});

test('recoverMemoryToCollections method of recover memory use case', async () => {
  jest
    .spyOn(RecoverMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  memoryintocollection.update = jest.fn(() => {
    return true;
  });
  collection.findOne = jest.fn(() => {
    return true;
  });
  memoryintocollection.create = jest.fn(() => {
    return true;
  });
  memoryintocollection.destroy = jest.fn(() => {
    return true;
  });

  await recoverMemoryUseCase.recoverMemoryToCollections();
  expect(memoryintocollection.update).toHaveBeenCalled();
});

test('Should throw exception for recoverMemoryToCollections method of recover memory use case', async () => {
  jest
    .spyOn(RecoverMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  memoryintocollection.update = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('recover memory for memory into collection in DB failed')
    );

  try {
    await recoverMemoryUseCase.recoverMemoryToCollections();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'recover memory for memory into collection in DB failed'
    );
  }
});

test('recoverMemoryTags method of recover memory use case', async () => {
  jest
    .spyOn(RecoverMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  memorytag.update = jest.fn(() => {
    return true;
  });

  await recoverMemoryUseCase.recoverMemoryTags();
  expect(memorytag.update).toHaveBeenCalled();
});

test('Should throw exception for recoverMemoryTags method of recover memory use case', async () => {
  jest
    .spyOn(RecoverMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  memorytag.update = jest
    .fn()
    .mockRejectedValueOnce(new Error('recover memory tag in DB failed'));

  try {
    await recoverMemoryUseCase.recoverMemoryTags();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('recover memory tag in DB failed');
  }
});
