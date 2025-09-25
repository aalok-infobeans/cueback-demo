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
const FriendRequestSentUseCase = require('../../../../api/v1/users/friends/FriendRequestSentUseCase');

const friends = jest.mock('../../../../models/friends');
const {
  mockSentFriendRequest,
  mockSentFriendResponse,
} = require('../../../_TestMocks_/friends/FriendsUtilsConstants');

const friendRequestSentUseCase = new FriendRequestSentUseCase(
  mockSentFriendRequest,
  'success',
  friends
);

const FRIEND_REQUEST_SENT_ERROR_MSG = 'Error in friend request sent';

test('Should call static method of friend request sent', async () => {
  const result = FriendRequestSentUseCase.create(
    mockSentFriendRequest,
    'success',
    friends
  );
  expect(result.request).toEqual(mockSentFriendRequest);
});

test('Successfully fetch friend request sent from database', async () => {
  jest
    .spyOn(FriendRequestSentUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  jest
    .spyOn(FriendRequestSentUseCase.prototype, 'findAllFriendRequestSent')
    .mockReturnValueOnce(mockSentFriendResponse);
  const result = await friendRequestSentUseCase.execute();
  expect(result.msgCode).toEqual('DATA_SUCCESS');
});

test('findAllFriendRequestSent function should throw exception', async () => {
  friends.findAndCountAll = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in findAllFriendRequestSent function')
    );
  try {
    await friendRequestSentUseCase.findAllFriendRequestSent();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred in findAllFriendRequestSent function'
    );
  }
});

test('Should throw exception if error occured while fetching friend request from database', async () => {
  jest
    .spyOn(FriendRequestSentUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  jest
    .spyOn(FriendRequestSentUseCase.prototype, 'findAllFriendRequestSent')
    .mockRejectedValue(new Error(FRIEND_REQUEST_SENT_ERROR_MSG));
  try {
    await friendRequestSentUseCase.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error in friend request sent');
  }
});
