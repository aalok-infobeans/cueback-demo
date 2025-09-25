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
const GetFriendListFromFriendCircle = require('../../../../api/v1/users/friendcircle/GetFriendListFromFriendCircle');

const GET_FRIEND_FROM_CIRCLE_ERROR_MSG =
  'Error occured in get friend list from friend circle use case';
const friendcircle = jest.mock('../../../../models/friendcircle');
const friendincircle = jest.mock('../../../../models/friendincircle');
const {
  mockGetFriendFromCircleRequest,
  mockGetFriendFromCircleResponse,
  mockGetFriendFromCircleResponseOne,
} = require('../../../_TestMocks_/friendCircle/FriendCircleUtilsConstants');

const getFriendListFromFriendCircle = new GetFriendListFromFriendCircle(
  mockGetFriendFromCircleRequest,
  'success, ok',
  friendcircle,
  friendincircle
);

test('Should call static method for getting circle data', async () => {
  const result = GetFriendListFromFriendCircle.create(
    mockGetFriendFromCircleRequest,
    'success',
    friendcircle,
    friendincircle
  );
  expect(result.request).toEqual(mockGetFriendFromCircleRequest);
});
test('Successfully fetch data using execute method', async () => {
  jest
    .spyOn(GetFriendListFromFriendCircle.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(GetFriendListFromFriendCircle.prototype, 'findCircle')
    .mockReturnValueOnce(mockGetFriendFromCircleResponseOne);
  jest
    .spyOn(GetFriendListFromFriendCircle.prototype, 'findFriendCircle')
    .mockReturnValueOnce(mockGetFriendFromCircleResponse);
  const result = await getFriendListFromFriendCircle.execute();
  expect(result.msgCode).toEqual('NO_DATA_FOUND');
});
test('findFriendCircle function should throw exception', async () => {
  friendincircle.findAndCountAll = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred findFriendCircle function')
    );
  try {
    await getFriendListFromFriendCircle.findFriendCircle();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred findFriendCircle function');
  }
});
test('Through exception, when error occured while fetching list', async () => {
  jest
    .spyOn(GetFriendListFromFriendCircle.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(GetFriendListFromFriendCircle.prototype, 'findFriendCircle')
    .mockRejectedValue(new Error(GET_FRIEND_FROM_CIRCLE_ERROR_MSG));
  jest
    .spyOn(GetFriendListFromFriendCircle.prototype, 'findCircle')
    .mockReturnValueOnce(true);
  try {
    await getFriendListFromFriendCircle.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occured in get friend list from friend circle use case'
    );
  }
});
