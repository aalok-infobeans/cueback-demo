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
const FriendRequestReceivedUseCase = require('../../../../api/v1/users/friends/FriendRequestReceivedUseCase');

const friends = jest.mock('../../../../models/friends');
const {
  mockReceiveFriendRequest,
  mockReceiveFriendResponse,
} = require('../../../_TestMocks_/friends/FriendsUtilsConstants');

const FRIEND_REQUEST_RECEIVE_ERROR_MSG = 'Error in friend request receive';

const friendRequestReceiveUseCase = new FriendRequestReceivedUseCase(
  mockReceiveFriendRequest,
  'success',
  friends
);

test('Should call static method of friend request receive', async () => {
  const result = FriendRequestReceivedUseCase.create(
    mockReceiveFriendRequest,
    'success',
    friends
  );
  expect(result.request).toEqual(mockReceiveFriendRequest);
});

test('Successfully fetch friend request receive from database', async () => {
  jest
    .spyOn(FriendRequestReceivedUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  jest
    .spyOn(
      FriendRequestReceivedUseCase.prototype,
      'findAllFriendRequestReceive'
    )
    .mockReturnValueOnce(mockReceiveFriendResponse);
  const result = await friendRequestReceiveUseCase.execute();
  expect(result.msgCode).toEqual('DATA_SUCCESS');
});

test('findAllFriendRequestReceive function should throw exception', async () => {
  friends.findAndCountAll = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in findAllFriendRequestReceive function')
    );
  try {
    await friendRequestReceiveUseCase.findAllFriendRequestReceive();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred in findAllFriendRequestReceive function'
    );
  }
});

test('Should throw exception if error occured while fetching friend request from database', async () => {
  jest
    .spyOn(FriendRequestReceivedUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  jest
    .spyOn(
      FriendRequestReceivedUseCase.prototype,
      'findAllFriendRequestReceive'
    )
    .mockRejectedValue(new Error(FRIEND_REQUEST_RECEIVE_ERROR_MSG));
  try {
    await friendRequestReceiveUseCase.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error in friend request receive');
  }
});
