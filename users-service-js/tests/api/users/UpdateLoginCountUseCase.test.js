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
    deleteCachedData: jest.fn().mockReturnValue(true),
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
jest.mock('../../../core/usersUtils', () => {
  return {
    mapResponseData: jest.fn().mockReturnValue(true),
  };
});
const UpdateLoginCountUseCase = require('../../../api/v1/users/UpdateLoginCountUseCase');

const users = jest.mock('../../../models/user');
const {
  mockGetUsersRequest2,
} = require('../../_TestMocks_/users/UserUtilsConstants');

const UPDATE_LOGIN_COUNT_ERROR_MSG =
  'Error occurred in UpdateLoginCountUseCase';

const updateLoginCountUseCase = new UpdateLoginCountUseCase(
  mockGetUsersRequest2,
  'success',
  users
);

test('Should call static method get user list', async () => {
  const result = UpdateLoginCountUseCase.create(
    mockGetUsersRequest2,
    'success',
    users
  );
  expect(result.request).toEqual(mockGetUsersRequest2);
});

test('Successfully update the user login count', async () => {
  jest
    .spyOn(UpdateLoginCountUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  jest
    .spyOn(UpdateLoginCountUseCase.prototype, 'updateLoginCount')
    .mockReturnValueOnce(true);
  jest
    .spyOn(UpdateLoginCountUseCase.prototype, 'getUserAndCacheIt')
    .mockReturnValueOnce(true);

  const result = await updateLoginCountUseCase.execute();
  expect(result.msgCode).toEqual('DATA_UPDATED');
});

test('Tests case for updateLoginCount function', async () => {
  users.increment = jest.fn(() => {
    return true;
  });
  const result = await updateLoginCountUseCase.updateLoginCount();
  expect(result).toEqual(undefined);
});
test('updateLoginCount function should through exception', async () => {
  users.increment = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in getUserByCognitoUID function')
    );
  try {
    await updateLoginCountUseCase.updateLoginCount();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in getUserByCognitoUID function');
  }
});

test('getUserAndCacheIt function should through exception', async () => {
  jest
    .spyOn(UpdateLoginCountUseCase.prototype, 'findUser')
    .mockReturnValueOnce(true);
  try {
    await updateLoginCountUseCase.getUserAndCacheIt();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in getUserAndCacheIt function');
  }
});

test('findUser function should through exception', async () => {
  users.findOne = jest
    .fn()
    .mockRejectedValueOnce(new Error('Error occurred in findUser function'));
  try {
    await updateLoginCountUseCase.findUser();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in findUser function');
  }
});

test('Tests case for findUser function', async () => {
  users.findOne = jest.fn(() => {
    return true;
  });
  const result = await updateLoginCountUseCase.findUser();
  expect(result).toEqual(true);
});

test('Tests case for getUserAndCacheIt function', async () => {
  users.findOne = jest.fn(() => {
    return true;
  });
  const result = await updateLoginCountUseCase.getUserAndCacheIt();
  expect(result).toEqual(undefined);
});

test('UpdateLoginCountUseCase should throw exception', async () => {
  jest
    .spyOn(UpdateLoginCountUseCase.prototype, 'validate')
    .mockReturnValueOnce(true);
  jest
    .spyOn(UpdateLoginCountUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(UpdateLoginCountUseCase.prototype, 'updateLoginCount')
    .mockRejectedValue(new Error(UPDATE_LOGIN_COUNT_ERROR_MSG));
  jest
    .spyOn(UpdateLoginCountUseCase.prototype, 'getUserAndCacheIt')
    .mockRejectedValue(new Error(UPDATE_LOGIN_COUNT_ERROR_MSG));
  try {
    await updateLoginCountUseCase.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in UpdateLoginCountUseCase');
  }
});
