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
const GetFriendCircleUseCase = require('../../../../api/v1/users/friendcircle/GetFriendCircleUseCase');

const GET_FRIEND_CIRCLE_ERROR_MSG =
  'Error occured in get friend circle use case';
const friendcircle = jest.mock('../../../../models/friendcircle');
const {
  mockGetCircleRequest,
  mockGetCircleResponse,
} = require('../../../_TestMocks_/friendCircle/FriendCircleUtilsConstants');

const getFriendCircleUseCase = new GetFriendCircleUseCase(
  mockGetCircleRequest,
  'success, ok',
  friendcircle
);

test('Should call static method for getting circle data', async () => {
  const result = GetFriendCircleUseCase.create(
    mockGetCircleRequest,
    'success',
    friendcircle
  );
  expect(result.request).toEqual(mockGetCircleRequest);
});
test('Successfully fetch data using execute method', async () => {
  jest
    .spyOn(GetFriendCircleUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(GetFriendCircleUseCase.prototype, 'findFriendCircle')
    .mockReturnValueOnce(mockGetCircleResponse);

  const result = await getFriendCircleUseCase.execute();
  expect(result.msgCode).toEqual('NO_DATA_FOUND');
});
test('case for findFriendCircle function', async () => {
  friendcircle.findAndCountAll = jest.fn(() => {
    return mockGetCircleResponse;
  });

  const result = await getFriendCircleUseCase.findFriendCircle();
  expect(result.id).toEqual(mockGetCircleResponse.id);
});

test('findFriendCircle function should throw exception', async () => {
  friendcircle.findAndCountAll = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred findFriendCircle function')
    );
  try {
    await getFriendCircleUseCase.findFriendCircle();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred findFriendCircle function');
  }
});
test('Get circle should throw exception', async () => {
  jest
    .spyOn(GetFriendCircleUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(GetFriendCircleUseCase.prototype, 'findFriendCircle')
    .mockRejectedValue(new Error(GET_FRIEND_CIRCLE_ERROR_MSG));
  try {
    await getFriendCircleUseCase.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occured in get friend circle use case');
  }
});
