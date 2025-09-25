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
const AddFriendIntoCircleUseCase = require('../../../../api/v1/users/friendcircle/AddFriendIntoCircleUseCase');

const friendincircle = jest.mock('../../../../models/friendincircle');
const friendcircle = jest.mock('../../../../models/friendcircle');
const friends = jest.mock('../../../../models/friends');

const {
  mockCreateFriendInCircleRequest,
  mockCreateFriendInCircleResponseOne,
  mockCreateFriendInCircleResponseTwo,
  mockCreateFriendInCircleResponseThree,
} = require('../../../_TestMocks_/friendCircle/FriendCircleUtilsConstants');

const ADD_FRIEND_IN_CIRCLE_ERROR_MSG = 'Adding friend in circle failed';

jest.mock('../../../../core/friendCircleUtils', () => {
  return {
    mapCreateFriendInCircle: jest.fn().mockReturnValue({
      friend_circle_id: 'Company',
      user_id: '5bfb6c05-95ba-4145-93c7-9a28c30d5366',
    }),
    mapCreateFriendInCircleResponse: jest.fn().mockReturnValue({
      friendCircleID: 1,
      circleName: 'Company',
      friendID: '5bfb6c05-95ba-4145-bc60-9a28c30d5366',
      createdAt: '2022-08-03T12:45:26.566Z',
      updatedAt: '2022-08-03T12:45:26.566Z',
    }),
  };
});

const addFriendIntoCircleUseCase = new AddFriendIntoCircleUseCase(
  mockCreateFriendInCircleRequest,
  'success',
  friendincircle,
  friendcircle,
  friends
);

test('Should call static method for adding friend in circle', async () => {
  const result = AddFriendIntoCircleUseCase.create(
    mockCreateFriendInCircleRequest,
    'success',
    friendincircle,
    friendcircle,
    friends
  );
  expect(result.request).toEqual(mockCreateFriendInCircleRequest);
});

test('Successfully create friend in circle into database', async () => {
  jest
    .spyOn(AddFriendIntoCircleUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(AddFriendIntoCircleUseCase.prototype, 'findFriendCircle')
    .mockReturnValueOnce(mockCreateFriendInCircleResponseOne);
  jest
    .spyOn(AddFriendIntoCircleUseCase.prototype, 'findFriend')
    .mockReturnValueOnce(mockCreateFriendInCircleResponseTwo);

  jest
    .spyOn(AddFriendIntoCircleUseCase.prototype, 'findOrCreateFriendInCircle')
    .mockReturnValueOnce(mockCreateFriendInCircleResponseThree);
  const result = await addFriendIntoCircleUseCase.execute();
  expect(result.msgCode).toEqual('FRIEND_ADDED_INTO_CIRCLE');
});

test('Empty or wrong data into database', async () => {
  jest
    .spyOn(AddFriendIntoCircleUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(AddFriendIntoCircleUseCase.prototype, 'findFriendCircle')
    .mockReturnValueOnce(mockCreateFriendInCircleResponseOne);
  jest
    .spyOn(AddFriendIntoCircleUseCase.prototype, 'findFriend')
    .mockReturnValueOnce(null);

  jest
    .spyOn(AddFriendIntoCircleUseCase.prototype, 'findOrCreateFriendInCircle')
    .mockReturnValueOnce(mockCreateFriendInCircleResponseThree);
  const result = await addFriendIntoCircleUseCase.execute();
  expect(result.msgCode).toEqual('FRIEND_CIRCLE_OR_CREATOR_NOT_EXIST');
});

test('case for findFriendCircle function', async () => {
  const addFriendInCircleUseCase = new AddFriendIntoCircleUseCase(
    mockCreateFriendInCircleRequest,
    'success',
    friendincircle,
    friendcircle,
    friends
  );
  friendcircle.findOne = jest.fn(() => {
    return mockCreateFriendInCircleResponseOne;
  });
  const result = await addFriendInCircleUseCase.findFriendCircle();
  expect(result.id).toEqual(mockCreateFriendInCircleResponseOne.id);
});

test('case for findFriend function', async () => {
  const addFriendInCircleUseCase = new AddFriendIntoCircleUseCase(
    mockCreateFriendInCircleRequest,
    'success',
    friendincircle,
    friendcircle,
    friends
  );
  friends.findOne = jest.fn(() => {
    return mockCreateFriendInCircleResponseTwo;
  });
  const result = await addFriendInCircleUseCase.findFriend();
  expect(result.id).toEqual(mockCreateFriendInCircleResponseTwo.id);
});

test('case for findOrCreateFriendInCircle function', async () => {
  const addFriendInCircleUseCase = new AddFriendIntoCircleUseCase(
    mockCreateFriendInCircleRequest,
    'success',
    friendincircle,
    friendcircle,
    friends
  );
  friendincircle.findOrCreate = jest.fn(() => {
    return mockCreateFriendInCircleResponseThree;
  });
  const result = await addFriendInCircleUseCase.findOrCreateFriendInCircle();
  expect(result.id).toEqual(mockCreateFriendInCircleResponseThree.id);
});

test('findFriendCircle function should throw exception', async () => {
  friendcircle.findOne = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred while finding friend circle')
    );
  try {
    await addFriendIntoCircleUseCase.findFriendCircle();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred while finding friend circle');
  }
});

test('findFriend function should throw exception', async () => {
  friends.findOne = jest
    .fn()
    .mockRejectedValueOnce(new Error('Error occurred while finding friend'));
  try {
    await addFriendIntoCircleUseCase.findFriend();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred while finding friend');
  }
});

test('findOrCreateFriendInCircle function should throw exception', async () => {
  friendincircle.findOrCreate = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred while finding or creating a friend in circle')
    );
  try {
    await addFriendIntoCircleUseCase.findOrCreateFriendInCircle();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred while finding or creating a friend in circle'
    );
  }
});

test('Should throw exception while adding friend in circle', async () => {
  jest
    .spyOn(AddFriendIntoCircleUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(AddFriendIntoCircleUseCase.prototype, 'findFriendCircle')
    .mockRejectedValue(new Error(ADD_FRIEND_IN_CIRCLE_ERROR_MSG));
  jest
    .spyOn(AddFriendIntoCircleUseCase.prototype, 'findFriend')
    .mockRejectedValue(new Error(ADD_FRIEND_IN_CIRCLE_ERROR_MSG));
  jest
    .spyOn(AddFriendIntoCircleUseCase.prototype, 'findOrCreateFriendInCircle')
    .mockRejectedValue(new Error(ADD_FRIEND_IN_CIRCLE_ERROR_MSG));
  try {
    await addFriendIntoCircleUseCase.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Adding friend in circle failed');
  }
});
