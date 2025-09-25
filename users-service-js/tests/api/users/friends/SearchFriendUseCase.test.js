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
const SearchFriendUseCase = require('../../../../api/v1/users/friends/SearchFriendUseCase');

const SEARCH_FRIEND_ERROR_MSG = 'Error in search friend';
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
    result: { count: 1 },
  };
});
const users = jest.mock('../../../../models/user');
const friends = jest.mock('../../../../models/friends');
const {
  mockSearchFriendRequest,
  mockSearchFriendResponse,
  mockSearchFriendResponseOne,
} = require('../../../_TestMocks_/friends/FriendsUtilsConstants');

const searchFriendUseCase = new SearchFriendUseCase(
  mockSearchFriendRequest,
  'success',
  friends,
  users
);

test('Should call static method of search friend', async () => {
  const result = SearchFriendUseCase.create(
    mockSearchFriendRequest,
    'success',
    friends
  );
  expect(result.request).toEqual(mockSearchFriendRequest);
});

test('Successfully fetch searched from database', async () => {
  jest
    .spyOn(SearchFriendUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  jest
    .spyOn(SearchFriendUseCase.prototype, 'getAllFriendList')
    .mockReturnValueOnce(mockSearchFriendResponse);
  jest
    .spyOn(SearchFriendUseCase.prototype, 'getUserDetailsObj')
    .mockReturnValueOnce(mockSearchFriendResponseOne);
  const result = await searchFriendUseCase.execute();
  expect(result.msgCode).toEqual('DATA_SUCCESS');
});

test('getAllFriendList function should throw exception', async () => {
  friends.findAndCountAll = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in getAllFriendList function')
    );
  try {
    await searchFriendUseCase.getAllFriendList();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in getAllFriendList function');
  }
});

test('Should throw exception if error occured while search friend from database', async () => {
  jest
    .spyOn(SearchFriendUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(SearchFriendUseCase.prototype, 'getUserDetailsObj')
    .mockRejectedValue(new Error(SEARCH_FRIEND_ERROR_MSG));
  jest
    .spyOn(SearchFriendUseCase.prototype, 'getAllFriendList')
    .mockRejectedValue(new Error(SEARCH_FRIEND_ERROR_MSG));
  try {
    await searchFriendUseCase.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error in search friend');
  }
});
