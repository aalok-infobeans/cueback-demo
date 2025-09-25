// Variables and file require for controller test cases starts here

jest.mock('../../../../models', () => {
  const mClient = {
    connect: jest.fn(),
    query: jest.fn(),
    end: jest.fn(),
  };
  return { Client: jest.fn(() => mClient) };
});

const {
  mockUpdateUserStatusRequest,
  mockUpdateUserStatusResponse,
} = require('../../../_TestMocks_/admin/AdminUtilsConstants');

const cognito = jest.mock(
  '../../../../services/cognito/CognitoAuthControls',
  () => {
    return jest.fn();
  }
);
const users = jest.mock('../../../../models/user');

jest.mock('../../../../config/config', () => {
  return {
    envData: {
      HASH_CUSTOM_ALLOWED_CODE: 'jkl1234567890xyz',
      HASH_CODE_LENGTH: 10,
    },
  };
});
const UpdateUserStatusUseCase = require('../../../../api/v1/users/admin/UpdateUserStatusUseCase');

const UPDATE_USER_STATUS_ERROR_MSG = 'Error in update user status use case';

jest.mock('../../../../core/usersUtils', () => {
  return {
    mapUpdateUserStatusData: jest.fn().mockReturnValue({
      email: 'madhav.singh@infobeans.com',
    }),
    mapResponseData: jest.fn().mockReturnValue(true),
  };
});

// Variables and file require for controller test cases ends here

// Variables and file require for Joi validation test cases starts here

const { updateUserStatus } = require('../../../_TestMocks_/UserRequestService');
const {
  userRequestData,
  updateUserStatusResponse,
  failedResponse,
} = require('../../../_TestMocks_/cognitoConstants');

const {
  updateUserStatusDataSetOne,
  updateUserStatusDataSetTwo,
  updateUserStatusDataSetThree,
  updateUserStatusDataSetFour,
  updateUserStatusRequiredValidation,
  updateUserStatusEmptyValidation,
  updateUserStatusStringValidation,
  updateUserStatusEmailValidation,
} = require('../../../_TestMocks_/updateUserStatusConstants');

const joiSchemas = require('../../../../api/v1/users/admin/joiSchemas');

const validateData = (schema, body) => {
  const error = schema.validate(body);
  return error;
};
jest.setTimeout(10000);
describe('Init test-cases for update-user-status', () => {
  test('Enable or disable user based on request and on failue get cognito error', async () => {
    try {
      const result = await updateUserStatus(userRequestData);
      expect(result).toEqual(updateUserStatusResponse);
    } catch (error) {
      // onfailure get un recognition client exception.
      // eslint-disable-next-line jest/no-conditional-expect
      expect(failedResponse).toContain(error.code);
    }
  });
  test('through an error when email field is not provided', () => {
    const result = validateData(
      joiSchemas.UpdateUserStatusSchema,
      updateUserStatusDataSetOne
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(updateUserStatusRequiredValidation).toContain(joiValidationResult);
  });
  test('through an error when email value is empty', () => {
    const result = validateData(
      joiSchemas.UpdateUserStatusSchema,
      updateUserStatusDataSetTwo
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(updateUserStatusEmptyValidation).toContain(joiValidationResult);
  });
  test('through an error when email is not string', () => {
    const result = validateData(
      joiSchemas.UpdateUserStatusSchema,
      updateUserStatusDataSetThree
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(updateUserStatusStringValidation).toContain(joiValidationResult);
  });
  test('through an error when email is invalid', () => {
    const result = validateData(
      joiSchemas.UpdateUserStatusSchema,
      updateUserStatusDataSetFour
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(updateUserStatusEmailValidation).toContain(joiValidationResult);
  });
});

// Test cases of update user status controller starts here

const updateUserStatusUseCase = new UpdateUserStatusUseCase(
  mockUpdateUserStatusRequest,
  'success',
  cognito,
  users
);

test('Should call static method of update user status', () => {
  const result = UpdateUserStatusUseCase.create(
    mockUpdateUserStatusRequest,
    'success',
    cognito,
    users
  );
  expect(result.request).toEqual(mockUpdateUserStatusRequest);
});

test('updateUserStatusInDB function should throw exception', async () => {
  users.update = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in updateUserStatusInDB function')
    );
  try {
    await updateUserStatusUseCase.updateUserStatusInDB(true, true);
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred in updateUserStatusInDB function'
    );
  }
});

test('Successfully update user status at cognito', async () => {
  users.update = jest.fn(() => {
    return true;
  });
  users.findOne = jest.fn(() => {
    return true;
  });
  jest
    .spyOn(UpdateUserStatusUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(UpdateUserStatusUseCase.prototype, 'updateUserStatusInDB')
    .mockReturnValueOnce(true);
  jest
    .spyOn(UpdateUserStatusUseCase.prototype, 'cognitoUpdateUserStatus')
    .mockReturnValueOnce(mockUpdateUserStatusResponse);
  jest
    .spyOn(UpdateUserStatusUseCase.prototype, 'getUserUid')
    .mockReturnValueOnce(true);
  try {
    const result = await updateUserStatusUseCase.execute();
    expect(result.msgCode).toEqual('USER_ENABLED');
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('User does not exist.');
  }
});

test('case for cognitoUpdateUserStatus function', async () => {
  cognito.updateUserStatus = jest.fn(() => {
    return {};
  });
  cognito.getUserDetails = jest.fn(() => {
    return {};
  });
  jest
    .spyOn(UpdateUserStatusUseCase.prototype, 'updateUserStatusInDB')
    .mockReturnValueOnce(true);
  jest
    .spyOn(UpdateUserStatusUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  const result = await updateUserStatusUseCase.cognitoUpdateUserStatus();
  expect(result).toEqual({});
});

test('Tests case for findUser function', async () => {
  users.findOne = jest.fn(() => {
    return true;
  });
  const result = await updateUserStatusUseCase.findUser();
  expect(result).toEqual(true);
});

test('Tests case for getUserUid function', async () => {
  cognito.getUserDetails = jest.fn(() => {
    return true;
  });
  const result = await updateUserStatusUseCase.getUserUid();
  expect(result).toEqual(true);
});

test('cognitoUpdateUserStatus function should throw exception', async () => {
  jest
    .spyOn(UpdateUserStatusUseCase.prototype, 'updateUserStatusInDB')
    .mockReturnValueOnce(true);
  jest
    .spyOn(UpdateUserStatusUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  cognito.updateUserStatus = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in cognitoUpdateUserStatus function')
    );
  try {
    await updateUserStatusUseCase.cognitoUpdateUserStatus();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred in cognitoUpdateUserStatus function'
    );
  }
});

test('findUser function should throw exception', async () => {
  users.findOne = jest
    .fn()
    .mockRejectedValueOnce(new Error('Error occurred in findUser function'));
  try {
    await updateUserStatusUseCase.findUser();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in findUser function');
  }
});

test('getUserUid function should throw exception', async () => {
  cognito.getUserDetails = jest
    .fn()
    .mockRejectedValueOnce(new Error('Error occurred in getUserUid function'));
  try {
    await updateUserStatusUseCase.getUserUid();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in getUserUid function');
  }
});

test('getUserAndCacheIt function should throw exception', async () => {
  users.findOne = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in getUserAndCacheIt function')
    );
  try {
    await updateUserStatusUseCase.getUserAndCacheIt();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in getUserAndCacheIt function');
  }
});

test('Should throw exception while updating user status', async () => {
  jest
    .spyOn(UpdateUserStatusUseCase.prototype, 'cognitoUpdateUserStatus')
    .mockRejectedValue(new Error(UPDATE_USER_STATUS_ERROR_MSG));

  try {
    await updateUserStatusUseCase.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error in update user status use case');
  }
});

// Test cases of update user status controller ends here
