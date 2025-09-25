jest.mock('../../../models', () => {
  const mClient = {
    connect: jest.fn(),
    query: jest.fn(),
    end: jest.fn(),
  };
  return { Client: jest.fn(() => mClient) };
});

jest.mock('../../../query/rawQuery', () => {
  return {
    updateUserConfigDetails: jest.fn().mockReturnValue(true),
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

const UpdateUserConfigUseCase = require('../../../api/v1/users/UpdateUserConfigUseCase');

const UPDATE_USER_CONFIG_ERROR_MSG =
  'Error occurred in UpdateUserConfigUseCase ::';
const users = jest.mock('../../../models/user');
const {
  mockGetUserConfigResponse,
  mockGetUsersRequest2,
} = require('../../_TestMocks_/users/UserUtilsConstants');

const updateUserConfigUseCase = new UpdateUserConfigUseCase(
  mockGetUsersRequest2,
  'success',
  users
);

test('Should call static method get user list', async () => {
  const result = UpdateUserConfigUseCase.create(
    mockGetUsersRequest2,
    'success',
    users
  );
  expect(result.request).toEqual(mockGetUsersRequest2);
});

test('Successfully update the user config data', async () => {
  jest
    .spyOn(UpdateUserConfigUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  jest
    .spyOn(UpdateUserConfigUseCase.prototype, 'getUserConfigData')
    .mockReturnValueOnce(mockGetUserConfigResponse);
  jest
    .spyOn(UpdateUserConfigUseCase.prototype, 'updateUserConfigData')
    .mockReturnValueOnce(true);
  jest
    .spyOn(UpdateUserConfigUseCase.prototype, 'findUser')
    .mockReturnValueOnce(true);
  const result = await updateUserConfigUseCase.execute();
  expect(result.msgCode).toEqual('DATA_UPDATED');
});

test('Tests case for getUserConfigData function', async () => {
  users.findOne = jest.fn(() => {
    return mockGetUserConfigResponse;
  });
  const result = await updateUserConfigUseCase.getUserConfigData();
  expect(result).toEqual(mockGetUserConfigResponse);
});

test('Tests case for findUser function', async () => {
  users.findOne = jest.fn(() => {
    return true;
  });
  const result = await updateUserConfigUseCase.findUser();
  expect(result).toEqual(true);
});

test('Tests case for updateUserConfigData function', async () => {
  users.findOne = jest.fn(() => {
    return true;
  });
  const result = await updateUserConfigUseCase.updateUserConfigData();
  expect(result).toEqual(true);
});

test('getUserConfigData function should throw exception', async () => {
  users.findOne = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in getUserConfigData function')
    );
  try {
    await updateUserConfigUseCase.getUserConfigData();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in getUserConfigData function');
  }
});

test('findUser function should throw exception', async () => {
  users.findOne = jest
    .fn()
    .mockRejectedValueOnce(new Error('Error occurred in findUser function'));
  try {
    await updateUserConfigUseCase.findUser();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in findUser function');
  }
});

test('Should throw exception if error occured while update user config data', async () => {
  jest
    .spyOn(UpdateUserConfigUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(UpdateUserConfigUseCase.prototype, 'getUserConfigData')
    .mockRejectedValue(new Error(UPDATE_USER_CONFIG_ERROR_MSG));
  jest
    .spyOn(UpdateUserConfigUseCase.prototype, 'updateUserConfigData')
    .mockRejectedValue(new Error(UPDATE_USER_CONFIG_ERROR_MSG));
  try {
    await updateUserConfigUseCase.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in UpdateUserConfigUseCase ::');
  }
});
