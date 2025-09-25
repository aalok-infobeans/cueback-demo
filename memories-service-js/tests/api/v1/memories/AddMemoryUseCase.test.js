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
        memory: [{ memoryID: 123 }],
        msgCode: 'MEMORY_CREATED',
      }),
    },
  };
});
jest.mock('../../../../config/config', () => {
  return {
    envData: jest.fn().mockReturnValue({
      S3_TEMP_BUCKET_NAME: 'test',
    }),
  };
});

jest.mock('../../../../core/serviceCallUtils', () => {
  return {
    callMediaService: jest.fn().mockReturnValue({
      message: 'SUCCESS',
      code: 200,
    }),
    callPromptService: jest.fn().mockReturnValue({
      message: 'SUCCESS',
      code: 200,
    }),
  };
});
jest.mock('../../../../core/memoryUtils', () => {
  return {
    createMemoryShareObject: jest
      .fn()
      .mockReturnValue([
        { user_id: '506e4f2d-0da7-493f-82ca-00f123c57368', memory_id: 1 },
      ]),
    createMemoryTagsObject: jest.fn().mockReturnValue([
      { tag: 'happy', memory_id: 1 },
      { tag: 'sad', memory_id: 1 },
    ]),
    createWhoElseWasThereObject: jest
      .fn()
      .mockReturnValue(['506e4f2d-0da7-493f-82ca-00f123c57368']),
    createCollaboratorsObject: jest
      .fn()
      .mockReturnValue(['506e4f2d-0da7-493f-82ca-00f123c57368']),
    createAllFriendMemoryShareObject: jest
      .fn()
      .mockReturnValue([
        { user_id: '506e4f2d-0da7-493f-82ca-00f123c57368', memory_id: 1 },
      ]),
    buildMediaData: jest.fn().mockReturnValue([
      {
        key: 'pdf-test.pdf',
        isBlackAndWhite: false,
        colorise: false,
      },
    ]),
    mapData: jest.fn().mockReturnValue([
      {
        subject: 'Pachmari Tour Part II',
        description: 'Pachmari Trip  Part II was awesome',
        is_image: true,
        is_digital_archive: true,
        whoCanSee: 1,
        whoElseWasThere: true,
        location: 'Indore',
        is_tag: false,
        allow_comment: true,
        is_collaborator: false,
        prompt_type: 1,
        prompt_id: 1245,
        status: 1,
        mindpop_id: 123,
        owner_id: '506e4f2d-0da7-493f-82ca-00f123c57368',
        date: '2022-07-08T10:23:50.078Z',
      },
    ]),
  };
});
jest.mock('../../../../core/collectionUtils', () => {
  return {
    createMemoryCollectionObject: jest.fn().mockReturnValue([
      {
        subject: 'Kite Ride 6',
        description:
          'The thought behind to Kite Ride was an inspiration to us new',
        is_image: true,
        is_digital_archive: false,
        whocansee: 2,
        whoelsewasthere: true,
        location: 'Indore',
        is_tag: false,
        allow_comment: true,
        is_collaborator: false,
        prompt_type: 2,
        prompt_id: 1245,
        status: 2,
        mindpop_id: 123,
        owner_id: '506e4f2d-0da7-493f-82ca-00f123c57368',
        date: '2020-08-10',
      },
    ]),
    mapHashValuesToCollectionId: jest.fn().mockReturnValue(['9x834y0341']),
  };
});

const AddMemoryUseCase = require('../../../../api/v1/memories/AddMemoryUseCase');
const GoogleMapApi = require('../../../../services/map/googleMapApi');
const {
  mockAddMemoryRequest,
  mockMemorySharedData,
  mockAddMemoryObject,
} = require('../../../_TestMocks_/MemoryUtilsConstants');

const memoryCollaborator = jest.mock('../../../../models/memorycollaborator');
const memory = jest.mock('../../../../models/memory');
const memorywhoelsewasthere = jest.mock(
  '../../../../models/memorywhoelsewasthere'
);
const memoryshare = jest.mock('../../../../models/memoryshare');
const memoryintocollection = jest.mock(
  '../../../../models/memoryintocollection'
);
const memorytag = jest.mock('../../../../models/memorytag');

jest.mock('../../../../core/serviceCallUtils', () => {
  return {
    callUserService: jest.fn().mockReturnValue(),
    callMediaService: jest.fn().mockReturnValue(),
  };
});

const addMemory = new AddMemoryUseCase(
  mockAddMemoryRequest,
  'success',
  memory,
  memoryshare,
  memorywhoelsewasthere,
  new GoogleMapApi(),
  memoryCollaborator,
  memoryintocollection,
  memorytag
);

test('Should call static method for add memory', async () => {
  const getMemoryCollaboratorsUseCase = AddMemoryUseCase.create(
    mockAddMemoryRequest,
    'success',
    memory,
    memoryshare,
    memorywhoelsewasthere,
    new GoogleMapApi(),
    memoryCollaborator,
    memoryintocollection
  );
  expect(getMemoryCollaboratorsUseCase.request).toEqual(mockAddMemoryRequest);
});

test('Should call execute method for add memory', async () => {
  jest
    .spyOn(AddMemoryUseCase.prototype, 'getMemoryAndCacheIt')
    .mockReturnValueOnce(true);
  jest.spyOn(AddMemoryUseCase.prototype, 'authorize').mockReturnValueOnce(true);
  jest.spyOn(AddMemoryUseCase.prototype, 'validate').mockReturnValueOnce(true);
  jest.spyOn(GoogleMapApi.prototype, 'getLatLong').mockReturnValueOnce({
    latitude: 22.6012917,
    longitude: 75.3024673,
  });

  await addMemory.execute();
  expect(new GoogleMapApi().getLatLong).toHaveBeenCalled();
});

test('Should throw exception for execute method for add memory', async () => {
  jest.spyOn(AddMemoryUseCase.prototype, 'authorize').mockReturnValueOnce(true);
  jest
    .spyOn(GoogleMapApi.prototype, 'getLatLong')
    .mockRejectedValueOnce(
      new Error('Error occurred while getLatLong of GoogleMapApi')
    );
  jest.spyOn(AddMemoryUseCase.prototype, 'validate').mockReturnValueOnce(true);
  try {
    await addMemory.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred while getLatLong of GoogleMapApi'
    );
  }
});

test('Should call addMemoryShare method for add memory', async () => {
  jest.spyOn(AddMemoryUseCase.prototype, 'authorize').mockReturnValueOnce(true);
  memoryshare.bulkCreate = jest.fn(() => {
    return mockMemorySharedData;
  });
  await addMemory.addMemoryShare();
  expect(memoryshare.bulkCreate).toHaveBeenCalled();
});

test('Should throw exception for addMemoryShare method for add memory', async () => {
  jest.spyOn(AddMemoryUseCase.prototype, 'authorize').mockReturnValueOnce(true);
  memoryshare.bulkCreate = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred while bulkcreate memoryshare object')
    );
  try {
    await addMemory.addMemoryShare();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred while bulkcreate memoryshare object'
    );
  }
});

test('Should call addMemoryWhoElseWasThere method for add memory', async () => {
  jest.spyOn(AddMemoryUseCase.prototype, 'authorize').mockReturnValueOnce(true);
  memorywhoelsewasthere.bulkCreate = jest.fn(() => {
    return ['506e4f2d-0da7-493f-82ca-00f123c57368'];
  });
  await addMemory.addMemoryWhoElseWasThere();
  expect(memorywhoelsewasthere.bulkCreate).toHaveBeenCalled();
});

test('Should throw exception for addMemoryWhoElseWasThere method for add memory', async () => {
  jest.spyOn(AddMemoryUseCase.prototype, 'authorize').mockReturnValueOnce(true);
  memorywhoelsewasthere.bulkCreate = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred while bulkcreate memorywhoelsewasthere object')
    );
  try {
    await addMemory.addMemoryWhoElseWasThere();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred while bulkcreate memorywhoelsewasthere object'
    );
  }
});

test('Should call addCollaborators method for add memory', async () => {
  jest.spyOn(AddMemoryUseCase.prototype, 'authorize').mockReturnValueOnce(true);
  memoryCollaborator.bulkCreate = jest.fn(() => {
    return ['506e4f2d-0da7-493f-82ca-00f123c57368'];
  });
  await addMemory.addCollaborators();
  expect(memorywhoelsewasthere.bulkCreate).toHaveBeenCalled();
});

test('Should throw exception for addCollaborators method for add memory', async () => {
  jest.spyOn(AddMemoryUseCase.prototype, 'authorize').mockReturnValueOnce(true);
  memoryCollaborator.bulkCreate = jest
    .fn()
    .mockRejectedValueOnce(
      new Error(
        'Error occurred while bulkcreate createCollaboratorsObject object'
      )
    );
  try {
    await addMemory.addCollaborators();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred while bulkcreate createCollaboratorsObject object'
    );
  }
});

test('Should call addTags method for add memory', async () => {
  jest.spyOn(AddMemoryUseCase.prototype, 'authorize').mockReturnValueOnce(true);
  memorytag.bulkCreate = jest.fn(() => {
    return [
      { tag: 'happy', memory_id: 1 },
      { tag: 'sad', memory_id: 1 },
    ];
  });
  await addMemory.addTags();
  expect(memorytag.bulkCreate).toHaveBeenCalled();
});

test('Should throw exception for addTags method for add memory', async () => {
  jest.spyOn(AddMemoryUseCase.prototype, 'authorize').mockReturnValueOnce(true);
  memorytag.bulkCreate = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred while bulkcreate createMemoryTagsObject')
    );
  try {
    await addMemory.addTags();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred while bulkcreate createMemoryTagsObject'
    );
  }
});

test('Should call addAllFreindsToMemoryShare method for add memory', async () => {
  jest.spyOn(AddMemoryUseCase.prototype, 'authorize').mockReturnValueOnce(true);
  memoryshare.bulkCreate = jest.fn(() => {
    return [{ user_id: '506e4f2d-0da7-493f-82ca-00f123c57368', memory_id: 1 }];
  });
  await addMemory.addAllFreindsToMemoryShare();
  expect(memoryshare.bulkCreate).toHaveBeenCalled();
});

test('Should call deleteMemoryCacheID method for add memory', async () => {
  jest.spyOn(AddMemoryUseCase.prototype, 'authorize').mockReturnValueOnce(true);
  await addMemory.deleteMemoryCacheID();
  expect(memoryshare.bulkCreate).toHaveBeenCalled();
});

test('Should call memoryShareWithAllFriends method for add memory', async () => {
  jest.spyOn(AddMemoryUseCase.prototype, 'authorize').mockReturnValueOnce(true);
  await addMemory.memoryShareWithAllFriends();
  expect(memoryshare.bulkCreate).toHaveBeenCalled();
});

test('Should call addPromptMemoryMapping method for add memory', async () => {
  jest.spyOn(AddMemoryUseCase.prototype, 'authorize').mockReturnValueOnce(true);
  await addMemory.addPromptMemoryMapping();
  expect(memoryshare.bulkCreate).toHaveBeenCalled();
});

test('Should throw exception for addAllFreindsToMemoryShare method for add memory', async () => {
  jest.spyOn(AddMemoryUseCase.prototype, 'authorize').mockReturnValueOnce(true);
  memorytag.bulkCreate = jest
    .fn()
    .mockRejectedValueOnce(
      new Error(
        'Error occurred while bulkcreate createAllFriendMemoryShareObject'
      )
    );
  try {
    await addMemory.addAllFreindsToMemoryShare();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred while bulkcreate createAllFriendMemoryShareObject'
    );
  }
});

test('Should call addMemoryToCollections method for add memory', async () => {
  jest.spyOn(AddMemoryUseCase.prototype, 'authorize').mockReturnValueOnce(true);
  memoryintocollection.bulkCreate = jest.fn(() => {
    return mockAddMemoryObject;
  });
  await addMemory.addMemoryToCollections();
  expect(memoryintocollection.bulkCreate).toHaveBeenCalled();
});

test('Should throw exception for addMemoryToCollections method for add memory', async () => {
  jest.spyOn(AddMemoryUseCase.prototype, 'authorize').mockReturnValueOnce(true);
  memoryCollaborator.bulkCreate = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred while bulkcreate addMemoryToCollections object')
    );
  try {
    await addMemory.addMemoryToCollections();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred while bulkcreate addMemoryToCollections object'
    );
  }
});

test('Should call validatePromptId method for update memory', async () => {
  jest.spyOn(AddMemoryUseCase.prototype, 'authorize').mockReturnValueOnce(true);
  addMemory.request.t('INVALID_PROMPT_ID');
  await addMemory.validatePromptId();
});

test('Should call buildMediaDataAndCallMediaService method for update memory', async () => {
  jest.spyOn(AddMemoryUseCase.prototype, 'authorize').mockReturnValueOnce(true);
  await addMemory.buildMediaDataAndCallMediaService();
  expect(memoryshare.bulkCreate).toHaveBeenCalled();
});
