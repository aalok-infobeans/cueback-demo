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
const reaction = jest.mock('../../../../models/reaction');
const reply = jest.mock('../../../../models/reply');
const comment = jest.mock('../../../../models/comment');

jest.mock('../../../../config/config', () => {
  return { envData: { CACHE_PREFIX: 'MSM' } };
});

const DeleteMemoryPermanentUseCase = require('../../../../api/v1/memories/DeleteMemoryPermanentUseCase');
const {
  mockDeleteMemoryRequest,
} = require('../../../_TestMocks_/MemoryUtilsConstants');
const {
  mockRecentlyDeletedCollection,
} = require('../../../_TestMocks_/CollectionUtilsConstants');

const deleteMemoryUseCase = new DeleteMemoryPermanentUseCase(
  mockDeleteMemoryRequest,
  'success',
  memory,
  memoryshare,
  memorywhoelsewasthere,
  memorycollaborator,
  memoryintocollection,
  memorytag,
  collection,
  comment,
  reply,
  reaction
);

test('Should call static method for deleting collection', async () => {
  const result = DeleteMemoryPermanentUseCase.create(
    mockDeleteMemoryRequest,
    'success',
    memory
  );
  expect(result.request).toEqual(mockDeleteMemoryRequest);
});

test('execute method of delete memory use case', async () => {
  jest
    .spyOn(DeleteMemoryPermanentUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(DeleteMemoryPermanentUseCase.prototype, 'validate')
    .mockReturnValueOnce(true);

  memory.destroy = jest.fn(() => {
    return true;
  });

  const result = await deleteMemoryUseCase.execute();
  expect(result.msgCode).toEqual('MEMORY_DELETED');
});

test('Should throw exception while deleting memory', async () => {
  jest
    .spyOn(DeleteMemoryPermanentUseCase.prototype, 'authorize')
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
    .spyOn(DeleteMemoryPermanentUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  memory.findOne = jest.fn(() => {
    return {
      id: 1,
      subject: 'New Memory',
      description: 'Memory description',
      status: 4,
    };
  });

  await deleteMemoryUseCase.findMemory();
  expect(memory.findOne).toHaveBeenCalled();
});

test('Should throw exception for findMemory method of delete memory use case', async () => {
  jest
    .spyOn(DeleteMemoryPermanentUseCase.prototype, 'authorize')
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

test('deleteMemoryForShare method of delete memory use case', async () => {
  jest
    .spyOn(DeleteMemoryPermanentUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  memoryshare.destroy = jest.fn(() => {
    return true;
  });

  await deleteMemoryUseCase.deleteMemoryForShare();
  expect(memory.destroy).toHaveBeenCalled();
});

test('Should throw exception for deleteMemoryForShare method of delete memory use case', async () => {
  jest
    .spyOn(DeleteMemoryPermanentUseCase.prototype, 'authorize')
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
    .spyOn(DeleteMemoryPermanentUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  memorywhoelsewasthere.destroy = jest.fn(() => {
    return true;
  });

  await deleteMemoryUseCase.deleteMemoryWhoElseWasThere();
  expect(memorywhoelsewasthere.destroy).toHaveBeenCalled();
});

test('Should throw exception for deleteMemoryWhoElseWasThere method of delete memory use case', async () => {
  jest
    .spyOn(DeleteMemoryPermanentUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  memorywhoelsewasthere.destroy = jest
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
    .spyOn(DeleteMemoryPermanentUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  memorycollaborator.destroy = jest.fn(() => {
    return true;
  });

  await deleteMemoryUseCase.deleteMemoryCollaborators();
  expect(memorycollaborator.destroy).toHaveBeenCalled();
});

test('Should throw exception for deleteMemoryCollaborators method of delete memory use case', async () => {
  jest
    .spyOn(DeleteMemoryPermanentUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  memorycollaborator.destroy = jest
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
    .spyOn(DeleteMemoryPermanentUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  memoryintocollection.destroy = jest.fn(() => {
    return true;
  });
  collection.findOne = jest.fn(() => {
    return mockRecentlyDeletedCollection;
  });
  memoryintocollection.create = jest.fn(() => {
    return true;
  });

  await deleteMemoryUseCase.deleteMemoryToCollections();
  expect(memoryintocollection.destroy).toHaveBeenCalled();
});

test('Should throw exception for deleteMemoryToCollections method of delete memory use case', async () => {
  jest
    .spyOn(DeleteMemoryPermanentUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  memoryintocollection.destroy = jest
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
    .spyOn(DeleteMemoryPermanentUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  memorytag.destroy = jest.fn(() => {
    return true;
  });

  await deleteMemoryUseCase.deleteMemoryTags();
  expect(memorytag.destroy).toHaveBeenCalled();
});

test('Should throw exception for deleteMemoryTags method of delete memory use case', async () => {
  jest
    .spyOn(DeleteMemoryPermanentUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  memorytag.destroy = jest
    .fn()
    .mockRejectedValueOnce(new Error('delete memory tag in DB failed'));

  try {
    await deleteMemoryUseCase.deleteMemoryTags();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('delete memory tag in DB failed');
  }
});

test('deleteMemoryReactions method of delete memory use case', async () => {
  jest
    .spyOn(DeleteMemoryPermanentUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  reaction.destroy = jest.fn(() => {
    return true;
  });

  await deleteMemoryUseCase.deleteMemoryReactions();
  expect(reaction.destroy).toHaveBeenCalled();
});

test('Should throw exception for deleteMemoryReactions method of delete memory use case', async () => {
  jest
    .spyOn(DeleteMemoryPermanentUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  reaction.destroy = jest
    .fn()
    .mockRejectedValueOnce(new Error('delete memory reaction in DB failed'));

  try {
    await deleteMemoryUseCase.deleteMemoryReactions();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('delete memory reaction in DB failed');
  }
});

test('deleteMemoryReply method of delete memory use case', async () => {
  jest
    .spyOn(DeleteMemoryPermanentUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  reply.destroy = jest.fn(() => {
    return true;
  });

  await deleteMemoryUseCase.deleteMemoryReply();
  expect(reaction.destroy).toHaveBeenCalled();
});

test('Should throw exception for deleteMemoryReply method of delete memory use case', async () => {
  jest
    .spyOn(DeleteMemoryPermanentUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  reply.destroy = jest
    .fn()
    .mockRejectedValueOnce(new Error('delete memory reply in DB failed'));

  try {
    await deleteMemoryUseCase.deleteMemoryReply();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('delete memory reply in DB failed');
  }
});

test('deleteMemoryComments method of delete memory use case', async () => {
  jest
    .spyOn(DeleteMemoryPermanentUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  reply.destroy = jest.fn(() => {
    return true;
  });

  await deleteMemoryUseCase.deleteMemoryComments();
  expect(reaction.destroy).toHaveBeenCalled();
});

test('Should throw exception for deleteMemoryComments method of delete memory use case', async () => {
  jest
    .spyOn(DeleteMemoryPermanentUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  reply.destroy = jest
    .fn()
    .mockRejectedValueOnce(new Error('delete memory comments in DB failed'));

  try {
    await deleteMemoryUseCase.deleteMemoryComments();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('delete memory comments in DB failed');
  }
});

test('getMemoryComments method of delete memory use case', async () => {
  jest
    .spyOn(DeleteMemoryPermanentUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  comment.findAll = jest.fn(() => {
    return [
      {
        id: 1,
        memory_id: 2,
        user_id: 123456789,
        comment_text: 'Hello',
        is_deleted: 0,
        created_at: '2023-03-27 20:36:10',
        updated_at: '2023-03-27 20:36:10',
      },
    ];
  });

  await deleteMemoryUseCase.getMemoryComments();
  expect(comment.findAll).toHaveBeenCalled();
});

test('Should throw exception for getMemoryComments method of delete memory use case', async () => {
  jest
    .spyOn(DeleteMemoryPermanentUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  comment.findAll = jest
    .fn()
    .mockRejectedValueOnce(new Error('get memory comments in DB failed'));

  try {
    await deleteMemoryUseCase.getMemoryComments();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('get memory comments in DB failed');
  }
});

test('getCommentReply method of delete memory use case', async () => {
  jest
    .spyOn(DeleteMemoryPermanentUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  reply.findAll = jest.fn(() => {
    return [
      {
        id: 1,
        comment_id: 2,
        user_id: 123456789,
        reply_text: 'Hello',
        is_deleted: 0,
        created_at: '2023-03-27 20:36:10',
        updated_at: '2023-03-27 20:36:10',
      },
    ];
  });

  await deleteMemoryUseCase.getCommentReply();
  expect(reply.findAll).toHaveBeenCalled();
});

test('Should throw exception for getCommentReply method of delete memory use case', async () => {
  jest
    .spyOn(DeleteMemoryPermanentUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  comment.findAll = jest
    .fn()
    .mockRejectedValueOnce(new Error('get comments reply in DB failed'));

  try {
    await deleteMemoryUseCase.getCommentReply();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('get comments reply in DB failed');
  }
});

test('callDeleteMediaService method of delete memory use case', async () => {
  jest
    .spyOn(DeleteMemoryPermanentUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  await deleteMemoryUseCase.callDeleteMediaService();
});

test('case for deleteMemory function', async () => {
  memory.destroy = jest.fn(() => {
    return true;
  });
  const result = await deleteMemoryUseCase.deleteMemory();
  expect(result).toEqual(true);
});

test('deleteMemory function should throw exception', async () => {
  memory.destroy = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in deleteMemory function')
    );
  try {
    await deleteMemoryUseCase.deleteMemory();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in deleteMemory function');
  }
});

test('Should throw exception for callDeleteMediaService method of delete memory use case', async () => {
  jest
    .spyOn(DeleteMemoryPermanentUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  try {
    await deleteMemoryUseCase.callDeleteMediaService(false);
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occured in callDeleteMediaService');
  }
});
