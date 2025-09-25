jest.mock('../../../../models', () => {
  const mClient = {
    connect: jest.fn(),
    query: jest.fn(),
    end: jest.fn(),
  };
  return { Client: jest.fn(() => mClient) };
});

jest.mock('../../../../config/config', () => {
  return {
    envData: {
      HASH_CUSTOM_ALLOWED_CODE: 'jkl1234567890xyz',
      HASH_CODE_LENGTH: 10,
    },
  };
});
const AddFriendCircleUseCase = require('../../../../api/v1/users/friendcircle/AddFriendCircleUseCase');

const friendcircle = jest.mock('../../../../models/friendcircle');
const user = jest.mock('../../../../models/user');

const {
  mockCreateCircleRequest,
  mockCreateCircleResponse,
  mockCreateCircleMapResponse,
} = require('../../../_TestMocks_/friendCircle/FriendCircleUtilsConstants');

jest.mock('../../../../core/friendCircleUtils', () => {
  return {
    mapCreateFriendCircle: jest.fn().mockReturnValue({
      name: 'Company',
      creator: '5bfb6c05-95ba-4145-bc60-9a28c30d5366',
    }),
    mapCreateFriendCircleResponse: jest.fn().mockReturnValue({
      circleID: 1,
      circleName: 'Company',
      creatorUid: '5bfb6c05-95ba-4145-bc60-9a28c30d5366',
      createdAt: '2022-08-03T12:45:26.566Z',
      updatedAt: '2022-08-03T12:45:26.566Z',
    }),
  };
});
const ADD_CIRCLE_ERROR_MSG = 'Error occurred while fetching creator of circle';

const addFriendCircleUseCase = new AddFriendCircleUseCase(
  mockCreateCircleRequest,
  'success, ok',
  friendcircle,
  user
);

test('Should call static method for creating circle', async () => {
  const result = AddFriendCircleUseCase.create(
    mockCreateCircleRequest,
    'success',
    friendcircle,
    user
  );
  expect(result.request).toEqual(mockCreateCircleRequest);
});

test('Successfully create friend circle into database', async () => {
  jest
    .spyOn(AddFriendCircleUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(AddFriendCircleUseCase.prototype, 'findUserByID')
    .mockReturnValueOnce(mockCreateCircleResponse);

  jest
    .spyOn(AddFriendCircleUseCase.prototype, 'createMapData')
    .mockReturnValueOnce(mockCreateCircleMapResponse);
  const result = await addFriendCircleUseCase.execute();
  expect(result.msgCode).toEqual('FRIEND_CIRCLE_ADDED_TO_DB');
});

test('Add circle with null or wrong details', async () => {
  jest
    .spyOn(AddFriendCircleUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(AddFriendCircleUseCase.prototype, 'findUserByID')
    .mockReturnValueOnce(null);

  jest
    .spyOn(AddFriendCircleUseCase.prototype, 'createMapData')
    .mockReturnValueOnce(mockCreateCircleMapResponse);
  const result = await addFriendCircleUseCase.execute();
  expect(result.msgCode).toEqual('CREATOR_NOT_EXIST');
});

test('case for findUserByID function', async () => {
  user.findOne = jest.fn(() => {
    return mockCreateCircleResponse;
  });
  const result = await addFriendCircleUseCase.findUserByID();
  expect(result.cognito_uid).toEqual(mockCreateCircleResponse.cognito_uid);
});

test('case for createMapData function', async () => {
  friendcircle.create = jest.fn(() => {
    return mockCreateCircleMapResponse;
  });
  const result = await addFriendCircleUseCase.createMapData(
    mockCreateCircleMapResponse
  );
  expect(result.creator).toEqual(mockCreateCircleMapResponse.creator);
});

test('createMapData function should throw exception', async () => {
  friendcircle.create = jest
    .fn()
    .mockRejectedValueOnce(new Error('Error occurred in mapping the data'));
  try {
    await addFriendCircleUseCase.createMapData();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in mapping the data');
  }
});

test('findUserByID function should throw exception', async () => {
  user.findOne = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred while fetching creator of circle')
    );
  try {
    await addFriendCircleUseCase.findUserByID();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred while fetching creator of circle'
    );
  }
});

test('Should throw exception while adding circle in database', async () => {
  jest
    .spyOn(AddFriendCircleUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(AddFriendCircleUseCase.prototype, 'findUserByID')
    .mockRejectedValue(new Error(ADD_CIRCLE_ERROR_MSG));
  jest
    .spyOn(AddFriendCircleUseCase.prototype, 'createMapData')
    .mockRejectedValue(new Error(ADD_CIRCLE_ERROR_MSG));
  try {
    await addFriendCircleUseCase.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred while fetching creator of circle'
    );
  }
});
