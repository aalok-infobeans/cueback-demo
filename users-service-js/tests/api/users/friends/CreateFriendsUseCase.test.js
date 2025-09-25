jest.mock('../../../../models', () => {
  const mClient = {
    connect: jest.fn(),
    query: jest.fn(),
    end: jest.fn(),
  };
  return { Client: jest.fn(() => mClient) };
});
const CreateFriendsUseCase = require('../../../../api/v1/users/friends/CreateFriendsUseCase');

const {
  mockCreateFriendRequest,
  mockCreateFriendResponse,
  mockCreateFriendSuccessResponse,
} = require('../../../_TestMocks_/friends/FriendsUtilsConstants');

const users = jest.mock('../../../../models/user');
const friends = jest.mock('../../../../models/friends');

const CREATE_FRIEND_ERROR_MSG = 'Error occured in create friend usecase';

jest.mock('../../../../core/friendUtils', () => {
  return {
    mapCreateFriend: jest.fn().mockReturnValue({
      requester_id: 'de6c2fdf-3800-4b0c-b569-e5a4a6458624',
      requestee_id: '5bfb6c05-95ba-4145-bc60-9a28c30d5366',
    }),
    mapCreateFriendResponse: jest.fn().mockReturnValue({
      requesterID: 'de6c2fdf-3800-4b0c-b569-e5a4a6458624',
      requesteeID: '5bfb6c05-95ba-4145-bc60-9a28c30d5366',
      isApproved: 0,
      createdAt: '2022-08-03T12:45:26.566Z',
      updatedAt: '2022-08-03T12:45:26.566Z',
    }),
  };
});

jest.mock('../../../../core/serviceCallUtils', () => {
  return {
    callNotificationService: jest.fn().mockReturnValue(),
  };
});

const createFriendUseCase = new CreateFriendsUseCase(
  mockCreateFriendRequest,
  'success, ok',
  users,
  friends
);

test('Should call static method create friend', async () => {
  const result = CreateFriendsUseCase.create(
    mockCreateFriendRequest,
    'success',
    users,
    friends
  );
  expect(result.request).toEqual(mockCreateFriendRequest);
});

test('Successfully create friend into database', async () => {
  jest
    .spyOn(CreateFriendsUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(CreateFriendsUseCase.prototype, 'findUser')
    .mockReturnValueOnce(mockCreateFriendResponse);

  jest
    .spyOn(CreateFriendsUseCase.prototype, 'findOrCreateFriend')
    .mockReturnValueOnce(mockCreateFriendSuccessResponse);
  jest
    .spyOn(CreateFriendsUseCase.prototype, 'sendFriendRequestNotification')
    .mockReturnValueOnce(true);
  const result = await createFriendUseCase.execute();
  expect(result.msgCode).toEqual('FRIEND_REQUEST_SENT');
});

test('case for findUser function', async () => {
  users.findAll = jest.fn(() => {
    return mockCreateFriendResponse;
  });
  const result = await createFriendUseCase.findUser();
  expect(result.cognito_uid).toEqual(mockCreateFriendResponse.cognito_uid);
});

test('case for findOrCreateFriend function', async () => {
  friends.findOrCreate = jest.fn(() => {
    return mockCreateFriendResponse;
  });
  const result = await createFriendUseCase.findOrCreateFriend();
  expect(result.id).toEqual(mockCreateFriendResponse.id);
});

test('findOrCreateFriend function should throw exception', async () => {
  friends.findOrCreate = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in findOrCreateFriend function')
    );
  try {
    await createFriendUseCase.findOrCreateFriend();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in findOrCreateFriend function');
  }
});

test('Should throw exception while sending friend request', async () => {
  jest
    .spyOn(CreateFriendsUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(CreateFriendsUseCase.prototype, 'findUser')
    .mockRejectedValue(new Error(CREATE_FRIEND_ERROR_MSG));
  jest
    .spyOn(CreateFriendsUseCase.prototype, 'findOrCreateFriend')
    .mockRejectedValue(new Error(CREATE_FRIEND_ERROR_MSG));
  try {
    await createFriendUseCase.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occured in create friend usecase');
  }
});
