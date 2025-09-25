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
const GetFriendsListUseCase = require('../../../../api/v1/users/friends/GetFriendsListUseCase');

const FRIEND_REQUEST_LIST_ERROR_MSG = 'Error in friend request list';
jest.mock('../../../../core/usersUtils', () => {
  return {
    mapUserDetailObjectForFriendList: jest.fn().mockReturnValue({
      name: {
        first: 'madhav',
        last: 'singh',
      },
      bio: '',
      userID: '71f11116-db38-4cc5-8d41-fa349792d675',
      profilePictures: '',
    }),
  };
});
const users = jest.mock('../../../../models/user');
const friends = jest.mock('../../../../models/friends');
const {
  mockGetFriendRequest,
  mockGetFriendResponse,
  mockGetFriendResponseOne,
} = require('../../../_TestMocks_/friends/FriendsUtilsConstants');

const getFriendsListUseCase = new GetFriendsListUseCase(
  mockGetFriendRequest,
  'success',
  friends,
  users
);

test('Should call static method of get friend list', async () => {
  const result = GetFriendsListUseCase.create(
    mockGetFriendRequest,
    'success',
    friends
  );
  expect(result.request).toEqual(mockGetFriendRequest);
});

test('Successfully fetch all friends list from database', async () => {
  jest
    .spyOn(GetFriendsListUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  jest
    .spyOn(GetFriendsListUseCase.prototype, 'getAllFriendList')
    .mockReturnValueOnce(mockGetFriendResponse);
  jest
    .spyOn(GetFriendsListUseCase.prototype, 'getUserDetailsObj')
    .mockReturnValueOnce(mockGetFriendResponseOne);
  const result = await getFriendsListUseCase.execute();
  expect(result.msgCode).toEqual('DATA_SUCCESS');
});

test('case for getUserDetailsObj function', async () => {
  users.findAndCountAll = jest.fn(() => {
    return mockGetFriendResponseOne;
  });
  const result = await getFriendsListUseCase.getUserDetailsObj();
  expect(result).toEqual(mockGetFriendResponseOne);
});

test('getUserDetailsObj function should throw exception', async () => {
  users.findAndCountAll = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in getUserDetailsObj function')
    );
  try {
    await getFriendsListUseCase.getUserDetailsObj();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in getUserDetailsObj function');
  }
});

test('getAllFriendList function should throw exception', async () => {
  friends.findAndCountAll = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in getAllFriendList function')
    );
  try {
    await getFriendsListUseCase.getAllFriendList();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in getAllFriendList function');
  }
});

test('Should throw exception if error occured while fetching friend list from database', async () => {
  jest
    .spyOn(GetFriendsListUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  jest
    .spyOn(GetFriendsListUseCase.prototype, 'getAllFriendList')
    .mockRejectedValue(new Error(FRIEND_REQUEST_LIST_ERROR_MSG));
  try {
    await getFriendsListUseCase.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error in friend request list');
  }
});
