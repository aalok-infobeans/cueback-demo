jest.mock('../../../models', () => {
  const mClient = {
    connect: jest.fn(),
    query: jest.fn(),
    end: jest.fn(),
  };
  return { Client: jest.fn(() => mClient) };
});

jest.mock('../../../services/redis/RedisClient', () => {
  return jest.fn(true);
});

jest.mock('../../../core/redisUtils', () => {
  return {
    getCachedData: jest.fn().mockReturnValue(true),
    setDataIntoCache: jest.fn().mockReturnValue(true),
  };
});

jest.mock('../../../core/usersUtils', () => {
  return {
    mapResponseData: jest.fn().mockReturnValue(true),
    filterResponseData: jest.fn().mockReturnValue(true),
  };
});

jest.mock('../../../config/config', () => {
  return {
    envData: {
      HASH_CUSTOM_ALLOWED_CODE: 'jkl1234567890xyz',
      HASH_CODE_LENGTH: 10,
    },
  };
});

const GetUsersUseCase = require('../../../api/v1/users/GetUsersUseCase');

const USER_LIST_ERROR_MSG = 'Error in users list fetching';
const users = jest.mock('../../../models/user');
const {
  mockGetUsersRequest,
  mockGetUsersResponse,
} = require('../../_TestMocks_/users/UserUtilsConstants');

const getUsersUseCase = new GetUsersUseCase(
  mockGetUsersRequest,
  'success',
  users
);

test('Should call static method get user list', async () => {
  const result = GetUsersUseCase.create(mockGetUsersRequest, 'success', users);
  expect(result.request).toEqual(mockGetUsersRequest);
});

test('Successfully fetch all users from database', async () => {
  jest.spyOn(GetUsersUseCase.prototype, 'authorize').mockReturnValueOnce(true);
  jest.spyOn(GetUsersUseCase.prototype, 'validate').mockReturnValueOnce(true);
  jest
    .spyOn(GetUsersUseCase.prototype, 'findAllUsers')
    .mockReturnValueOnce(mockGetUsersResponse);
  jest
    .spyOn(GetUsersUseCase.prototype, 'findUserByID')
    .mockReturnValueOnce(true);
  const result = await getUsersUseCase.execute();
  expect(result.msgCode).toEqual('DATA_SUCCESS');
});

test('case for findAllUsers function', async () => {
  users.findAndCountAll = jest.fn(() => {
    return mockGetUsersResponse;
  });
  const result = await getUsersUseCase.findAllUsers();
  expect(result).toEqual(mockGetUsersResponse);
});

test('case for findUserByID function', async () => {
  users.findAll = jest.fn(() => {
    return true;
  });
  const result = await getUsersUseCase.findUserByID(true);
  expect(result).toEqual(true);
});

test('findAllUsers function should throw exception', async () => {
  users.findAndCountAll = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in findAllUsers function')
    );
  try {
    await getUsersUseCase.findAllUsers();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in findAllUsers function');
  }
});

test('findUserByID function should throw exception', async () => {
  users.findAll = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in findUserByID function')
    );
  try {
    await getUsersUseCase.findUserByID();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in findUserByID function');
  }
});

test('Should throw exception if error occured while fetching users list from database', async () => {
  jest.spyOn(GetUsersUseCase.prototype, 'authorize').mockReturnValueOnce(true);
  jest.spyOn(GetUsersUseCase.prototype, 'validate').mockReturnValueOnce(true);
  jest
    .spyOn(GetUsersUseCase.prototype, 'findAllUsers')
    .mockRejectedValue(new Error(USER_LIST_ERROR_MSG));
  jest
    .spyOn(GetUsersUseCase.prototype, 'findUserByID')
    .mockRejectedValue(new Error(USER_LIST_ERROR_MSG));
  try {
    await getUsersUseCase.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error in users list fetching');
  }
});
