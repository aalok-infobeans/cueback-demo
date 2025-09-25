jest.mock('../../../../models', () => {
  const mClient = {
    connect: jest.fn(),
    query: jest.fn(),
    end: jest.fn(),
  };
  return { Client: jest.fn(() => mClient) };
});
const ApproveDeclineFriendRequest = require('../../../../api/v1/users/friends/ApproveDeclineFriendRequest');
const {
  mockApproveDeclineFriendRequest,
  mockApproveDeclineFriendRequestOne,
  mockApproveDeclineFriendRequestTwo,
  mockApproveDeclineFriendResponse,
  mockApproveDeclineFriendResponseOne,
  mockApproveDeclineFriendResponseTwo,
  mockApproveDeclineFriendResponseThree,
  mockApproveDeclineFriendResponseFive,
  mockApproveDeclineFriendResponseSeven,
} = require('../../../_TestMocks_/friends/FriendsUtilsConstants');

const friends = jest.mock('../../../../models/friends');

const APPROVE_DECLINE_FRIEND_ERROR_MSG =
  'Error occured in approve decline use case';

test('Should call static method create friend', async () => {
  const result = ApproveDeclineFriendRequest.create(
    mockApproveDeclineFriendRequest,
    'success',
    friends
  );
  expect(result.request).toEqual(mockApproveDeclineFriendRequest);
});

test('Successfully approve friend request', async () => {
  const approveDeclineFriendRequest = new ApproveDeclineFriendRequest(
    mockApproveDeclineFriendRequest,
    'success',
    friends
  );
  jest
    .spyOn(ApproveDeclineFriendRequest.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(ApproveDeclineFriendRequest.prototype, 'getFriendRequest')
    .mockReturnValueOnce(mockApproveDeclineFriendResponse);

  jest
    .spyOn(ApproveDeclineFriendRequest.prototype, 'updateFriendRequest')
    .mockReturnValueOnce(mockApproveDeclineFriendResponseThree);
  const result = await approveDeclineFriendRequest.execute();
  expect(result.msgCode).toEqual('APPROVE_FRIEND');
});

test('Already approve friend request', async () => {
  const approveDeclineFriendRequest = new ApproveDeclineFriendRequest(
    mockApproveDeclineFriendRequest,
    'success',
    friends
  );
  jest
    .spyOn(ApproveDeclineFriendRequest.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(ApproveDeclineFriendRequest.prototype, 'getFriendRequest')
    .mockReturnValueOnce(mockApproveDeclineFriendResponseOne);

  jest
    .spyOn(ApproveDeclineFriendRequest.prototype, 'updateFriendRequest')
    .mockReturnValueOnce(mockApproveDeclineFriendResponseThree);
  const result = await approveDeclineFriendRequest.execute();
  expect(result.msgCode).toEqual('FRIEND_REQUEST_ALREADY_APPROVED');
});

test('When friend request is in decline state', async () => {
  const approveDeclineFriendRequest = new ApproveDeclineFriendRequest(
    mockApproveDeclineFriendRequest,
    'success',
    friends
  );
  jest
    .spyOn(ApproveDeclineFriendRequest.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(ApproveDeclineFriendRequest.prototype, 'getFriendRequest')
    .mockReturnValueOnce(mockApproveDeclineFriendResponseTwo);
  const result = await approveDeclineFriendRequest.execute();
  expect(result.msgCode).toEqual('FRIEND_REQUEST_IS_IN_DECLINED_STATE');
});

test('Successfully unfriend a friend', async () => {
  const approveDeclineFriendRequest = new ApproveDeclineFriendRequest(
    mockApproveDeclineFriendRequestTwo,
    'success',
    friends
  );
  jest
    .spyOn(ApproveDeclineFriendRequest.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(ApproveDeclineFriendRequest.prototype, 'getFriendRequest')
    .mockReturnValueOnce(mockApproveDeclineFriendResponseOne);

  jest
    .spyOn(ApproveDeclineFriendRequest.prototype, 'deletedFriendRequest')
    .mockReturnValueOnce(mockApproveDeclineFriendResponseFive);
  const result = await approveDeclineFriendRequest.execute();
  expect(result.msgCode).toEqual('UNFRIEND');
});

test('Unfriend only when it is approved friend', async () => {
  const approveDeclineFriendRequest = new ApproveDeclineFriendRequest(
    mockApproveDeclineFriendRequestTwo,
    'success',
    friends
  );
  jest
    .spyOn(ApproveDeclineFriendRequest.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(ApproveDeclineFriendRequest.prototype, 'getFriendRequest')
    .mockReturnValueOnce(mockApproveDeclineFriendResponseSeven);

  jest
    .spyOn(ApproveDeclineFriendRequest.prototype, 'deletedFriendRequest')
    .mockReturnValueOnce(mockApproveDeclineFriendResponseFive);
  const result = await approveDeclineFriendRequest.execute();
  expect(result.msgCode).toEqual('PLEASE_APPROVED_FIRST');
});

test('Cannot decline a request if it is approved', async () => {
  const approveDeclineFriendRequest = new ApproveDeclineFriendRequest(
    mockApproveDeclineFriendRequestOne,
    'success',
    friends
  );
  jest
    .spyOn(ApproveDeclineFriendRequest.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(ApproveDeclineFriendRequest.prototype, 'getFriendRequest')
    .mockReturnValueOnce(mockApproveDeclineFriendResponseOne);

  jest
    .spyOn(ApproveDeclineFriendRequest.prototype, 'updateFriendRequest')
    .mockReturnValueOnce(mockApproveDeclineFriendResponseThree);
  const result = await approveDeclineFriendRequest.execute();
  expect(result.msgCode).toEqual('DECLINE_STATUS_CANNOT_BE_FULLFILL');
});

test('When friend request already in decline state', async () => {
  const approveDeclineFriendRequest = new ApproveDeclineFriendRequest(
    mockApproveDeclineFriendRequestOne,
    'success',
    friends
  );
  jest
    .spyOn(ApproveDeclineFriendRequest.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(ApproveDeclineFriendRequest.prototype, 'getFriendRequest')
    .mockReturnValueOnce(mockApproveDeclineFriendResponseTwo);

  jest
    .spyOn(ApproveDeclineFriendRequest.prototype, 'updateFriendRequest')
    .mockReturnValueOnce(mockApproveDeclineFriendResponseThree);
  const result = await approveDeclineFriendRequest.execute();
  expect(result.msgCode).toEqual('ALREADY_DECLINE_FRIEND');
});

test('Decline a friend request', async () => {
  const approveDeclineFriendRequest = new ApproveDeclineFriendRequest(
    mockApproveDeclineFriendRequestOne,
    'success',
    friends
  );
  jest
    .spyOn(ApproveDeclineFriendRequest.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(ApproveDeclineFriendRequest.prototype, 'getFriendRequest')
    .mockReturnValueOnce(mockApproveDeclineFriendResponse);

  jest
    .spyOn(ApproveDeclineFriendRequest.prototype, 'updateFriendRequest')
    .mockReturnValueOnce(mockApproveDeclineFriendResponseThree);
  const result = await approveDeclineFriendRequest.execute();
  expect(result.msgCode).toEqual('DECLINE_FRIEND');
});

test('case for getFriendRequest function', async () => {
  const approveDeclineFriendRequest = new ApproveDeclineFriendRequest(
    mockApproveDeclineFriendRequest,
    'success',
    friends
  );
  friends.findAll = jest.fn(() => {
    return mockApproveDeclineFriendResponse;
  });
  const result = await approveDeclineFriendRequest.getFriendRequest();
  expect(result).toEqual(mockApproveDeclineFriendResponse);
});

test('Should throw error getFriendRequest of approve decline friend request', async () => {
  const approveDeclineFriendRequest = new ApproveDeclineFriendRequest(
    mockApproveDeclineFriendRequest,
    'success',
    friends
  );
  friends.findAll = jest
    .fn()
    .mockRejectedValueOnce(new Error('Error occurred in getFriendRequest'));
  try {
    await approveDeclineFriendRequest.getFriendRequest();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in getFriendRequest');
  }
});

test('Case for updateFriendRequest function', async () => {
  const approveDeclineFriendRequest = new ApproveDeclineFriendRequest(
    mockApproveDeclineFriendRequest,
    'success',
    friends
  );
  friends.update = jest.fn(() => {
    return mockApproveDeclineFriendResponseThree;
  });
  const result = await approveDeclineFriendRequest.updateFriendRequest();
  expect(result).toEqual(mockApproveDeclineFriendResponseThree);
});

test('Should throw error updateFriendRequest of approve decline friend request', async () => {
  const approveDeclineFriendRequest = new ApproveDeclineFriendRequest(
    mockApproveDeclineFriendRequest,
    'success',
    friends
  );
  friends.update = jest
    .fn()
    .mockRejectedValueOnce(new Error('Error occurred in updateFriendRequest'));
  try {
    await approveDeclineFriendRequest.updateFriendRequest();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in updateFriendRequest');
  }
});

test('Case for deletedFriendRequest function', async () => {
  const approveDeclineFriendRequest = new ApproveDeclineFriendRequest(
    mockApproveDeclineFriendRequestTwo,
    'success',
    friends
  );
  friends.destroy = jest.fn(() => {
    return mockApproveDeclineFriendResponseFive;
  });
  const result = await approveDeclineFriendRequest.deletedFriendRequest();
  expect(result).toEqual(mockApproveDeclineFriendResponseFive);
});

test('Should throw error deletedFriendRequest method of approve decline friend request', async () => {
  const approveDeclineFriendRequest = new ApproveDeclineFriendRequest(
    mockApproveDeclineFriendRequest,
    'success',
    friends
  );
  friends.destroy = jest
    .fn()
    .mockRejectedValueOnce(new Error('Error occurred in deletedFriendRequest'));
  try {
    await approveDeclineFriendRequest.deletedFriendRequest();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in deletedFriendRequest');
  }
});

test('Should throw exception while approve decline request', async () => {
  const approveDeclineFriendRequest = new ApproveDeclineFriendRequest(
    mockApproveDeclineFriendRequest,
    'success',
    friends
  );
  jest
    .spyOn(ApproveDeclineFriendRequest.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(ApproveDeclineFriendRequest.prototype, 'getFriendRequest')
    .mockRejectedValue(new Error(APPROVE_DECLINE_FRIEND_ERROR_MSG));
  jest
    .spyOn(ApproveDeclineFriendRequest.prototype, 'updateFriendRequest')
    .mockRejectedValue(new Error(APPROVE_DECLINE_FRIEND_ERROR_MSG));
  jest
    .spyOn(ApproveDeclineFriendRequest.prototype, 'deletedFriendRequest')
    .mockRejectedValue(new Error(APPROVE_DECLINE_FRIEND_ERROR_MSG));
  try {
    await approveDeclineFriendRequest.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occured in approve decline use case');
  }
});
