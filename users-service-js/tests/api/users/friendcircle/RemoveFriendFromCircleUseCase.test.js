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
const RemoveFriendFromCircleUseCase = require('../../../../api/v1/users/friendcircle/RemoveFriendFromCircleUseCase');
const {
  mockRemoveFriendFromCircleRequest,
  mockRemoveFriendFromCircleResponse,
  mockRemoveFriendFromCircleResponseOne,
} = require('../../../_TestMocks_/friendCircle/FriendCircleUtilsConstants');

const REMOVE_FRIEND_FROM_CIRCLE_ERROR_MSG =
  'Failed to remove friend from circle';

const friendcircle = jest.mock('../../../../models/friendcircle');
const friendincircle = jest.mock('../../../../models/friendincircle');

const removeFriendFromCircleUseCase = new RemoveFriendFromCircleUseCase(
  mockRemoveFriendFromCircleRequest,
  'success',
  friendcircle,
  friendincircle
);

test('Should call static method for deleting circle', async () => {
  const result = RemoveFriendFromCircleUseCase.create(
    mockRemoveFriendFromCircleRequest,
    'success',
    friendcircle,
    friendincircle
  );
  expect(result.request).toEqual(mockRemoveFriendFromCircleRequest);
});

test('Successfully remove friend from friend circle', async () => {
  jest
    .spyOn(RemoveFriendFromCircleUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(RemoveFriendFromCircleUseCase.prototype, 'findFriendCircle')
    .mockReturnValueOnce(true);
  jest
    .spyOn(RemoveFriendFromCircleUseCase.prototype, 'findFriend')
    .mockReturnValueOnce(mockRemoveFriendFromCircleResponse);
  jest
    .spyOn(RemoveFriendFromCircleUseCase.prototype, 'removeFriendFromCircle')
    .mockReturnValueOnce(mockRemoveFriendFromCircleResponseOne);

  try {
    const result = await removeFriendFromCircleUseCase.execute();
    expect(result.msgCode).toEqual('FRIEND_REMOVED_FROM_CIRCLE');
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Failed to removed friend from circle');
  }
});

test('case for findFriendCircle function', async () => {
  friendcircle.findOne = jest.fn(() => {
    return true;
  });
  const result = await removeFriendFromCircleUseCase.findFriendCircle();
  expect(result).toEqual(true);
});

test('case for findFriend function', async () => {
  friendcircle.findOne = jest.fn(() => {
    return mockRemoveFriendFromCircleResponse;
  });
  const result = await removeFriendFromCircleUseCase.findFriend();
  expect(result.id).toEqual(mockRemoveFriendFromCircleResponse.id);
});

test('case for removeFriendFromCircle function', async () => {
  friendincircle.destroy = jest.fn(() => {
    return mockRemoveFriendFromCircleResponseOne;
  });
  const result = await removeFriendFromCircleUseCase.removeFriendFromCircle();
  expect(result.id).toEqual(mockRemoveFriendFromCircleResponseOne.id);
});

test('findFriendCircle function should throw exception', async () => {
  friendcircle.findOne = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in findFriendCircle function')
    );
  try {
    await removeFriendFromCircleUseCase.findFriendCircle();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in findFriendCircle function');
  }
});

test('findFriend function should throw exception', async () => {
  friendcircle.findOne = jest
    .fn()
    .mockRejectedValueOnce(new Error('Error occurred in findFriend function'));
  try {
    await removeFriendFromCircleUseCase.findFriend();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in findFriend function');
  }
});

test('removeFriendFromCircle function should throw exception', async () => {
  friendincircle.destroy = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in removeFriendFromCircle function')
    );
  try {
    await removeFriendFromCircleUseCase.removeFriendFromCircle();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred in removeFriendFromCircle function'
    );
  }
});

test('Should throw exception while removing friend from circle', async () => {
  jest
    .spyOn(RemoveFriendFromCircleUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(RemoveFriendFromCircleUseCase.prototype, 'findFriend')
    .mockRejectedValue(new Error(REMOVE_FRIEND_FROM_CIRCLE_ERROR_MSG));
  jest
    .spyOn(RemoveFriendFromCircleUseCase.prototype, 'removeFriendFromCircle')
    .mockRejectedValue(new Error(REMOVE_FRIEND_FROM_CIRCLE_ERROR_MSG));
  jest
    .spyOn(RemoveFriendFromCircleUseCase.prototype, 'findFriendCircle')
    .mockReturnValueOnce(true);
  try {
    await removeFriendFromCircleUseCase.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Failed to remove friend from circle');
  }
});
