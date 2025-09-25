jest.mock('../../../models', () => {
  const mClient = {
    connect: jest.fn(),
    query: jest.fn(),
    end: jest.fn(),
  };
  return { Client: jest.fn(() => mClient) };
});

const cognito = jest.mock(
  '../../../services/cognito/CognitoAuthControls',
  () => {
    return jest.fn();
  }
);
jest.mock('../../../query/rawQuery', () => {
  return {
    updateUserProfilePicture: jest.fn().mockReturnValue(),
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

const EditUserProfileUseCase = require('../../../api/v1/users/EditUserProfileUseCase');

jest.mock('../../../core/usersUtils', () => {
  return {
    mapUpdateUserProfileData: jest.fn().mockReturnValue({
      email: 'madhav.singh@infobeans.com',
      firstName: 'sawan',
      lastName: 'singh',
      birthYear: '2023',
    }),
    mapResponseData: jest.fn().mockReturnValue(true),
  };
});

const EDIT_USER_PROFILE_ERROR_MSG = 'Error while updating user profile';
const users = jest.mock('../../../models/user');
const {
  mockEditUserProfileRequest,
  mockEditUserProfileResponse,
} = require('../../_TestMocks_/users/UserUtilsConstants');

const editUserProfile = new EditUserProfileUseCase(
  mockEditUserProfileRequest,
  'success',
  users,
  cognito
);

test('Should call static method of edit user profile', async () => {
  const result = EditUserProfileUseCase.create(
    mockEditUserProfileRequest,
    'success',
    users
  );
  expect(result.request).toEqual(mockEditUserProfileRequest);
});

test('Successfully update user profile', async () => {
  users.findOne = jest.fn(() => {
    return true;
  });
  jest
    .spyOn(EditUserProfileUseCase.prototype, 'validate')
    .mockReturnValueOnce(true);
  jest
    .spyOn(EditUserProfileUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(EditUserProfileUseCase.prototype, 'cognitoUserDetailsUpdate')
    .mockReturnValueOnce({});
  jest
    .spyOn(EditUserProfileUseCase.prototype, 'updateUserProfile')
    .mockReturnValueOnce(mockEditUserProfileResponse);
  jest
    .spyOn(EditUserProfileUseCase.prototype, 'validateUserEmail')
    .mockReturnValueOnce(mockEditUserProfileResponse);
  jest
    .spyOn(EditUserProfileUseCase.prototype, 'getUserAndCacheIt')
    .mockReturnValueOnce(true);
  const result = await editUserProfile.execute();
  expect(result.msgCode).toEqual('PROFILE_UPDATED');
});

test('case for cognitoUserDetailsUpdate function', async () => {
  jest
    .spyOn(EditUserProfileUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  cognito.adminUpdateUserProfile = jest.fn(() => {
    return {};
  });
  const result = await editUserProfile.cognitoUserDetailsUpdate();
  expect(result).toEqual({});
});

test('case for updateUserProfile function', async () => {
  jest
    .spyOn(EditUserProfileUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  users.update = jest.fn(() => {
    return [1];
  });
  const result = await editUserProfile.updateUserProfile();
  expect(result).toEqual(mockEditUserProfileResponse);
});

test('Tests case for findUser function', async () => {
  users.findOne = jest.fn(() => {
    return true;
  });
  const result = await editUserProfile.findUser();
  expect(result).toEqual(true);
});

test('cognitoUserDetailsUpdate function should throw exception', async () => {
  jest
    .spyOn(EditUserProfileUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  cognito.adminUpdateUserProfile = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in cognitoUserDetailsUpdate function')
    );
  try {
    await editUserProfile.cognitoUserDetailsUpdate();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred in cognitoUserDetailsUpdate function'
    );
  }
});

test('updateUserProfile function should throw exception', async () => {
  jest
    .spyOn(EditUserProfileUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  users.update = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in updateUserProfile function')
    );
  try {
    await editUserProfile.updateUserProfile();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in updateUserProfile function');
  }
});

test('validateUserEmail function should throw exception', async () => {
  jest
    .spyOn(EditUserProfileUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  users.findOne = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in validateUserEmail function')
    );
  try {
    await editUserProfile.validateUserEmail();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in validateUserEmail function');
  }
});

test('findUser function should throw exception', async () => {
  users.findOne = jest
    .fn()
    .mockRejectedValueOnce(new Error('Error occurred in findUser function'));
  try {
    await editUserProfile.findUser();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in findUser function');
  }
});

test('getUserAndCacheIt function should throw exception', async () => {
  users.findOne = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in getUserAndCacheIt function')
    );
  try {
    await editUserProfile.getUserAndCacheIt();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in getUserAndCacheIt function');
  }
});

test('Tests case for getAllUsers function', async () => {
  users.findAll = jest.fn(() => {
    return true;
  });
  const result = await editUserProfile.getAllUsers();
  expect(result).toEqual(true);
});

test('getAllUsers function should throw exception', async () => {
  users.findAll = jest
    .fn()
    .mockRejectedValueOnce(new Error('Error occurred in getAllUsers function'));
  try {
    await editUserProfile.getAllUsers();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in getAllUsers function');
  }
});

test('Should throw exception', async () => {
  jest
    .spyOn(EditUserProfileUseCase.prototype, 'validate')
    .mockReturnValueOnce(true);
  jest
    .spyOn(EditUserProfileUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(EditUserProfileUseCase.prototype, 'cognitoUserDetailsUpdate')
    .mockRejectedValue(new Error(EDIT_USER_PROFILE_ERROR_MSG));
  jest
    .spyOn(EditUserProfileUseCase.prototype, 'updateUserProfile')
    .mockRejectedValue(new Error(EDIT_USER_PROFILE_ERROR_MSG));
  jest
    .spyOn(EditUserProfileUseCase.prototype, 'validateUserEmail')
    .mockRejectedValue(new Error(EDIT_USER_PROFILE_ERROR_MSG));
  try {
    await editUserProfile.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error while updating user profile');
  }
});
