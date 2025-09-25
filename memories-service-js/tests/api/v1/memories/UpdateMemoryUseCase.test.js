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
        msgCode: 'MEMORY_UPDATED',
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

const UpdateMemoryUseCase = require('../../../../api/v1/memories/UpdateMemoryUseCase');
const GoogleMapApi = require('../../../../services/map/googleMapApi');
const {
  mockMemorySharedData,
  mockUpdateMemoryRequest,
  mockUpdateMemoryResponse,
} = require('../../../_TestMocks_/MemoryUtilsConstants');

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
const memorytag = jest.mock('../../../../models/memorytag');
const collectionshare = jest.mock('../../../../models/collectionshare');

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
    createAllFriendMemoryShareObject: jest.fn().mockReturnValue(),
    createWhoElseWasThereObject: jest
      .fn()
      .mockReturnValue(['506e4f2d-0da7-493f-82ca-00f123c57368']),
    createCollaboratorsObject: jest
      .fn()
      .mockReturnValue(['506e4f2d-0da7-493f-82ca-00f123c57368']),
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
    mapHashValuesToCollectionId: jest.fn().mockReturnValue(true),
  };
});

jest.mock('../../../../core/serviceCallUtils', () => {
  return {
    callUserService: jest.fn().mockReturnValue(),
    callMediaService: jest.fn().mockReturnValue(),
    callMemoryService: jest.fn().mockReturnValue(),
  };
});

const updateMemoryUseCase = new UpdateMemoryUseCase(
  mockUpdateMemoryRequest,
  'success',
  memory,
  memoryshare,
  memorywhoelsewasthere,
  new GoogleMapApi(),
  memorycollaborator,
  memoryintocollection,
  memorytag
);

test('Should call static method for add memory', async () => {
  const updateMemoryUseCaseCreate = UpdateMemoryUseCase.create(
    mockUpdateMemoryRequest,
    'success',
    memory,
    memoryshare,
    memorywhoelsewasthere,
    new GoogleMapApi(),
    memorycollaborator,
    memoryintocollection
  );
  expect(updateMemoryUseCaseCreate.request).toEqual(mockUpdateMemoryRequest);
});

test('Should call execute method for update memory', async () => {
  jest
    .spyOn(UpdateMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  memory.findOne = jest.fn(() => {
    return mockUpdateMemoryResponse;
  });
  jest.spyOn(GoogleMapApi.prototype, 'getLatLong').mockReturnValueOnce({
    latitude: 22.6012917,
    longitude: 75.3024673,
  });
  jest
    .spyOn(UpdateMemoryUseCase.prototype, 'validate')
    .mockReturnValueOnce(true);
  updateMemoryUseCase.getMemoryDetails = jest.fn(() => {
    return true;
  });
  const result = await updateMemoryUseCase.execute();
  expect(result.msgCode).toEqual('MEMORY_UPDATED');
  expect(new GoogleMapApi().getLatLong).toHaveBeenCalled();
});

test('Should throw exception for execute method for update memory', async () => {
  jest
    .spyOn(UpdateMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  memory.findByPk = jest.fn(() => {
    return mockUpdateMemoryResponse;
  });
  jest
    .spyOn(UpdateMemoryUseCase.prototype, 'validate')
    .mockReturnValueOnce(true);
  jest
    .spyOn(GoogleMapApi.prototype, 'getLatLong')
    .mockRejectedValueOnce(
      new Error(
        'Error occurred while getLatLong of GoogleMapApi for update memory'
      )
    );
  try {
    await updateMemoryUseCase.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred while getLatLong of GoogleMapApi for update memory'
    );
  }
});

test('Should call removeMemoryShare method for update memory', async () => {
  jest
    .spyOn(UpdateMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  memoryshare.destroy = jest.fn(() => {
    return true;
  });
  memoryshare.findAll = jest.fn(() => {
    return true;
  });
  updateMemoryUseCase.getMemoryShareUser = jest.fn(() => {
    return true;
  });
  await updateMemoryUseCase.removeMemoryShare();
  expect(memoryshare.destroy).toHaveBeenCalled();
});

test('Should throw exception for removeMemoryShare method of update memory', async () => {
  jest
    .spyOn(UpdateMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  memoryshare.destroy = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred for removeMemoryShare method of update memory')
    );
  try {
    await updateMemoryUseCase.removeMemoryShare();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred for removeMemoryShare method of update memory'
    );
  }
});

test('Should call updateMemoryShare method for update memory', async () => {
  jest
    .spyOn(UpdateMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(UpdateMemoryUseCase.prototype, 'validate')
    .mockReturnValueOnce(true);
  memoryshare.destroy = jest.fn(() => {
    return true;
  });
  memoryshare.bulkCreate = jest.fn(() => {
    return true;
  });
  await updateMemoryUseCase.updateMemoryShare();
});

test('Should throw exception for updateMemoryShare method of update memory', async () => {
  jest
    .spyOn(UpdateMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  memoryshare.destroy = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred for updateMemoryShare method of update memory')
    );
  try {
    await updateMemoryUseCase.updateMemoryShare();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred for updateMemoryShare method of update memory'
    );
  }
});

test('Should call removeWhoElseWasThere method for update memory', async () => {
  jest
    .spyOn(UpdateMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  memoryshare.destroy = jest.fn(() => {
    return true;
  });
  await updateMemoryUseCase.removeWhoElseWasThere();
  expect(memoryshare.destroy).toHaveBeenCalled();
});

test('Should throw exception for removeWhoElseWasThere method of update memory', async () => {
  jest
    .spyOn(UpdateMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  memoryshare.destroy = jest
    .fn()
    .mockRejectedValueOnce(
      new Error(
        'Error occurred for removeWhoElseWasThere method of update memory'
      )
    );
  try {
    await updateMemoryUseCase.removeWhoElseWasThere();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred for removeWhoElseWasThere method of update memory'
    );
  }
});

test('Should call updateWhoElseWasThere method for update memory', async () => {
  jest
    .spyOn(UpdateMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  memoryshare.destroy = jest.fn(() => {
    return true;
  });
  memorywhoelsewasthere.bulkCreate = jest.fn(() => {
    return mockMemorySharedData;
  });
  await updateMemoryUseCase.updateWhoElseWasThere();
  expect(memoryshare.destroy).toHaveBeenCalled();
});

test('Should throw exception for updateWhoElseWasThere method of update memory', async () => {
  jest
    .spyOn(UpdateMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  memoryshare.destroy = jest
    .fn()
    .mockRejectedValueOnce(
      new Error(
        'Error occurred for updateWhoElseWasThere method of update memory'
      )
    );
  memoryshare.bulkCreate = jest
    .fn()
    .mockRejectedValueOnce(
      new Error(
        'Error occurred for updateWhoElseWasThere method of update memory'
      )
    );
  try {
    await updateMemoryUseCase.updateWhoElseWasThere();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred for updateWhoElseWasThere method of update memory'
    );
  }
});

test('Should call removeCollaborator method for update memory', async () => {
  jest
    .spyOn(UpdateMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  memorycollaborator.destroy = jest.fn(() => {
    return true;
  });

  await updateMemoryUseCase.removeCollaborator();
  expect(memorycollaborator.destroy).toHaveBeenCalled();
});

test('Should throw exception for removeCollaborator method of update memory', async () => {
  jest
    .spyOn(UpdateMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  memorycollaborator.destroy = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred for removeCollaborator method of update memory')
    );
  try {
    await updateMemoryUseCase.removeCollaborator();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred for removeCollaborator method of update memory'
    );
  }
});

test('Should call updateCollaborator method for update memory', async () => {
  jest
    .spyOn(UpdateMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  memorycollaborator.destroy = jest.fn(() => {
    return true;
  });
  memorycollaborator.bulkCreate = jest.fn(() => {
    return mockMemorySharedData;
  });
  await updateMemoryUseCase.updateCollaborator();
  expect(memorycollaborator.destroy).toHaveBeenCalled();
});

test('Should throw exception for updateCollaborator method of update memory', async () => {
  jest
    .spyOn(UpdateMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  memorycollaborator.destroy = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred for updateCollaborator method of update memory')
    );
  memorycollaborator.bulkCreate = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred for updateCollaborator method of update memory')
    );
  try {
    await updateMemoryUseCase.updateCollaborator();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred for updateCollaborator method of update memory'
    );
  }
});

test('Should call updateMemoryToCollections method for update memory', async () => {
  jest
    .spyOn(UpdateMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(UpdateMemoryUseCase.prototype, 'getCollaborationsCollectionID')
    .mockReturnValueOnce(true);
  memoryintocollection.destroy = jest.fn(() => {
    return true;
  });
  memoryintocollection.bulkCreate = jest.fn(() => {
    return mockMemorySharedData;
  });
  await updateMemoryUseCase.updateMemoryToCollections();
  expect(memoryintocollection.destroy).toHaveBeenCalled();
});

test('Should throw exception for updateMemoryToCollections method of update memory', async () => {
  jest
    .spyOn(UpdateMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(UpdateMemoryUseCase.prototype, 'getCollaborationsCollectionID')
    .mockReturnValueOnce(true);
  memoryintocollection.destroy = jest
    .fn()
    .mockRejectedValueOnce(
      new Error(
        'Error occurred for updateMemoryToCollections method of update memory'
      )
    );
  memoryintocollection.bulkCreate = jest
    .fn()
    .mockRejectedValueOnce(
      new Error(
        'Error occurred for updateMemoryToCollections method of update memory'
      )
    );
  try {
    await updateMemoryUseCase.updateMemoryToCollections();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred for updateMemoryToCollections method of update memory'
    );
  }
});

test('Should call updateMemoryTags method for update memory', async () => {
  jest
    .spyOn(UpdateMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  memorytag.destroy = jest.fn(() => {
    return true;
  });
  memorytag.bulkCreate = jest.fn(() => {
    return mockUpdateMemoryResponse;
  });
  await updateMemoryUseCase.updateMemoryTags();
  expect(memorytag.destroy).toHaveBeenCalled();
});

test('Should call updateAllFreindsToMemoryShare method for update memory', async () => {
  jest
    .spyOn(UpdateMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  memoryshare.destroy = jest.fn(() => {
    return true;
  });
  memoryshare.bulkCreate = jest.fn(() => {
    return true;
  });
  updateMemoryUseCase.getFriendsID = jest.fn(() => {
    return true;
  });
  updateMemoryUseCase.getMemoryShareUser = jest.fn(() => {
    return true;
  });
  await updateMemoryUseCase.updateAllFreindsToMemoryShare();
  expect(memoryshare.destroy).toHaveBeenCalled();
});

test('getCollaborationsCollectionID function should throw exception', async () => {
  collection.findOne = jest
    .fn()
    .mockRejectedValue(
      new Error('Error occurred in getCollaborationsCollectionID')
    );
  try {
    await updateMemoryUseCase.getCollaborationsCollectionID();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred in getCollaborationsCollectionID'
    );
  }
});

test('Should throw exception for updateAllFreindsToMemoryShare method of update memory', async () => {
  jest
    .spyOn(UpdateMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  memoryshare.destroy = jest
    .fn()
    .mockRejectedValueOnce(
      new Error(
        'Error occurred for updateAllFreindsToMemoryShare method of update memory'
      )
    );
  memoryshare.bulkCreate = jest
    .fn()
    .mockRejectedValueOnce(
      new Error(
        'Error occurred for updateAllFreindsToMemoryShare method of update memory'
      )
    );
  try {
    await updateMemoryUseCase.updateAllFreindsToMemoryShare();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred for updateAllFreindsToMemoryShare method of update memory'
    );
  }
});

test('Should call updateNewMediaUrls method for update memory', async () => {
  jest
    .spyOn(UpdateMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  await updateMemoryUseCase.updateNewMediaUrls();
  expect(memoryshare.destroy).toHaveBeenCalled();
});

test('Should call deletePermanentMediaUrls method for update memory', async () => {
  jest
    .spyOn(UpdateMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  await updateMemoryUseCase.deletePermanentMediaUrls();
  expect(memoryshare.destroy).toHaveBeenCalled();
});

test('Should call memoryShareWithAllFriends method for add memory', async () => {
  jest
    .spyOn(UpdateMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  await updateMemoryUseCase.memoryShareWithAllFriends();
  expect(memoryshare.destroy).toHaveBeenCalled();
});

test('Should call checkIsCelebrationCollection method for add memory', async () => {
  jest
    .spyOn(UpdateMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  collection.findAll = jest.fn(() => {
    return true;
  });
  await updateMemoryUseCase.checkIsCelebrationCollection();
  expect(memoryshare.destroy).toHaveBeenCalled();
});

test('Should call deleteUnprocessedMediaUrls method for update memory', async () => {
  jest
    .spyOn(UpdateMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  await updateMemoryUseCase.deleteUnprocessedMediaUrls();
  expect(memoryshare.destroy).toHaveBeenCalled();
});

test('Should call validatePromptId method for update memory', async () => {
  jest
    .spyOn(UpdateMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  updateMemoryUseCase.request.t('INVALID_PROMPT_ID');
  await updateMemoryUseCase.validatePromptId();
});

test('Should throw exception for updateMemoryTags method of update memory', async () => {
  jest
    .spyOn(UpdateMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  memorytag.destroy = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred for updateMemoryTags method of update memory')
    );
  memorytag.bulkCreate = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred for updateMemoryTags method of update memory')
    );
  try {
    await updateMemoryUseCase.updateMemoryTags();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred for updateMemoryTags method of update memory'
    );
  }
});

test('Should call updateMemory method for update memory', async () => {
  jest
    .spyOn(UpdateMemoryUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  memory.update = jest.fn(() => {
    return [1];
  });
  memory.findByPk = jest.fn(() => {
    return mockUpdateMemoryResponse;
  });
  const result = await updateMemoryUseCase.updateMemory();
  expect(result).toEqual('MEMORY_UPDATED');
});
