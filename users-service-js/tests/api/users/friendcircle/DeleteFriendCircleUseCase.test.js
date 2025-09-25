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
        msgCode: 'FRIEND_CIRCLE_DELETED',
      }),
    },
  };
});
jest.mock('../../../../config/config', () => {
  return {
    envData: {
      HASH_CUSTOM_ALLOWED_CODE: 'jkl1234567890xyz',
      HASH_CODE_LENGTH: 10,
    },
  };
});
const DeleteFriendCircleUseCase = require('../../../../api/v1/users/friendcircle/DeleteFriendCircleUseCase');
const {
  mockDeleteCircleRequest,
  mockRemoveCircleResponse,
  mockRemoveCircleResponseOne,
} = require('../../../_TestMocks_/friendCircle/FriendCircleUtilsConstants');

const DELETE_FRIEND_CIRCLE_ERROR_MSG = 'Failed to remove friend circle';

const friendcircle = jest.mock('../../../../models/friendcircle');
const friendincircle = jest.mock('../../../../models/friendincircle');

const deleteFriendCircleUseCase = new DeleteFriendCircleUseCase(
  mockDeleteCircleRequest,
  'success',
  friendcircle,
  friendincircle
);

test('Should call static method for deleting circle', async () => {
  const result = DeleteFriendCircleUseCase.create(
    mockDeleteCircleRequest,
    'success',
    friendcircle,
    friendincircle
  );
  expect(result.request).toEqual(mockDeleteCircleRequest);
});

test('Successfully remove friend circle', async () => {
  jest
    .spyOn(DeleteFriendCircleUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  try {
    const result = await deleteFriendCircleUseCase.execute();
    expect(result.msgCode).toEqual('FRIEND_CIRCLE_DELETED');
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Failed to removed friend from circle');
  }
});

test('case for deleteFriendCircle function', async () => {
  jest
    .spyOn(DeleteFriendCircleUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  friendcircle.destroy = jest.fn(() => {
    return mockRemoveCircleResponse;
  });
  const result = await deleteFriendCircleUseCase.deleteFriendCircle();
  expect(result).toEqual(mockRemoveCircleResponse);
});
test('case for deleteFriendsFromFriendCircle function', async () => {
  jest
    .spyOn(DeleteFriendCircleUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  friendincircle.destroy = jest.fn(() => {
    return mockRemoveCircleResponseOne;
  });
  const result =
    await deleteFriendCircleUseCase.deleteFriendsFromFriendCircle();
  expect(result).toEqual(mockRemoveCircleResponseOne);
});

test('deleteFriendCircle function should throw exception', async () => {
  jest
    .spyOn(DeleteFriendCircleUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  friendcircle.destroy = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in deleteFriendCircle function')
    );
  try {
    await deleteFriendCircleUseCase.deleteFriendCircle();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in deleteFriendCircle function');
  }
});

test('deleteFriendsFromFriendCircle function should throw exception', async () => {
  jest
    .spyOn(DeleteFriendCircleUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  friendincircle.destroy = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in deleteFriendsFromFriendCircle function')
    );
  try {
    await deleteFriendCircleUseCase.deleteFriendsFromFriendCircle();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred in deleteFriendsFromFriendCircle function'
    );
  }
});
test('updateMessageCode method of delete friend circle with not found', async () => {
  jest
    .spyOn(DeleteFriendCircleUseCase.prototype, 'authorize')
    .mockReturnValue(true);
  const result = deleteFriendCircleUseCase.updateMessageCode(0, 0);
  expect(result).toEqual('RECORD_NOT_FOUND');
});

test('updateMessageCode method of delete friend circle', async () => {
  jest
    .spyOn(DeleteFriendCircleUseCase.prototype, 'authorize')
    .mockReturnValue(true);
  const result = deleteFriendCircleUseCase.updateMessageCode(1, 0);
  expect(result).toEqual('FRIEND_CIRCLE_DELETED');
});

test('Should throw exception while removing circle', async () => {
  jest
    .spyOn(DeleteFriendCircleUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(DeleteFriendCircleUseCase.prototype, 'deleteFriendCircle')
    .mockRejectedValue(new Error(DELETE_FRIEND_CIRCLE_ERROR_MSG));
  jest
    .spyOn(DeleteFriendCircleUseCase.prototype, 'deleteFriendsFromFriendCircle')
    .mockRejectedValue(new Error(DELETE_FRIEND_CIRCLE_ERROR_MSG));
  try {
    await deleteFriendCircleUseCase.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Failed to remove friend circle');
  }
});
