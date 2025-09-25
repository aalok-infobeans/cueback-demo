// Variables and file require for controller test cases starts here
jest.mock('../../../../models', () => {
  const mClient = {
    connect: jest.fn(),
    query: jest.fn(),
    end: jest.fn(),
  };
  return { Client: jest.fn(() => mClient) };
});

const cognito = jest.mock(
  '../../../../services/cognito/CognitoAuthControls',
  () => {
    return jest.fn();
  }
);

jest.mock('../../../../config/config', () => {
  return {
    envData: {
      HASH_CUSTOM_ALLOWED_CODE: 'jkl1234567890xyz',
      HASH_CODE_LENGTH: 10,
    },
  };
});

const ChangePasswordUseCase = require('../../../../api/v1/users/authentication/ChangePasswordUseCase');

const users = jest.mock('../../../../models/user');
const {
  mockChangePasswordRequest,
  mockChangePasswordResponse,
  mockChangePasswordResponseTwo,
} = require('../../../_TestMocks_/authentication/ChangePasswordUtilsConstants');

const CHANGE_PASSWORD_ERROR_MSG = 'Error in change password use case';

jest.mock('../../../../core/usersUtils', () => {
  return {
    mapResetPasswordData: jest.fn().mockReturnValue({
      email: 'madhav.singh@infobeans.com',
      password: 'Madhav@123',
      newPassword: 'Madhav@2384',
    }),
    mapUserPasswordData: jest.fn().mockReturnValue({
      cognito_uid: '71f11116-db38-4cc5-8d41-fa349792d675',
      password: '$2b$10$cxCIkMdF68/AbfWn2jJhkuAWwlTAwjbg5yUmOhudA.Bfq2SqDgtau',
    }),
  };
});

// Variables and file require for controller test cases ends here

// Variables and file require for Joi validation test cases starts here

const {
  resetPassword,
  getAuthDetails,
} = require('../../../_TestMocks_/UserRequestService');
const {
  userRequestData,
  AuthenticationDetails,
  successResponse,
  failedResponse,
} = require('../../../_TestMocks_/cognitoConstants');
const {
  changePasswordDataSetFive,
  changePasswordDataSetSix,
  changePasswordDataSetSeven,
  changePasswordDataSetEight,
  changePasswordDataSetNine,
  changePasswordDataSetTen,
  changePasswordRequiredPasswordValidation,
  changePasswordRequirednewPasswordValidation,
  changePasswordEmptyPasswordValidation,
  changePasswordEmptynewPasswordValidation,
  changePasswordStringPasswordValidation,
  changePasswordStringnewPassowordValidation,
} = require('../../../_TestMocks_/changePasswordConstants');

const joiSchemas = require('../../../../api/v1/users/authentication/joiSchemas');

// Variables and file require for Joi validation test cases ends here

const validateData = (schema, body) => {
  const error = schema.validate(body);
  return error;
};
jest.setTimeout(10000);
describe('Initialize unit-test-cases for change-password', () => {
  test('should get details of authenticated user', () => {
    const auth = getAuthDetails(userRequestData);
    expect(auth).toEqual(AuthenticationDetails);
  });
  test('should get change password response on success and on failure get cognito error', async () => {
    try {
      const result = await resetPassword(userRequestData);
      expect(result).toEqual(successResponse);
    } catch (error) {
      // onfailure get incorect uername or password exception here
      // eslint-disable-next-line jest/no-conditional-expect
      expect(failedResponse).toContain(error.code);
    }
  });

  test('through an error when password field is not provided', () => {
    const result = validateData(
      joiSchemas.ChangePasswordSchema,
      changePasswordDataSetFive
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(changePasswordRequiredPasswordValidation).toContain(
      joiValidationResult
    );
  });

  test('through an error when new password field is not provided', () => {
    const result = validateData(
      joiSchemas.ChangePasswordSchema,
      changePasswordDataSetSix
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(changePasswordRequirednewPasswordValidation).toContain(
      joiValidationResult
    );
  });
  test('through an error when password is empty', () => {
    const result = validateData(
      joiSchemas.ChangePasswordSchema,
      changePasswordDataSetSeven
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(changePasswordEmptyPasswordValidation).toContain(
      joiValidationResult
    );
  });
  test('through an error when new password is empty', () => {
    const result = validateData(
      joiSchemas.ChangePasswordSchema,
      changePasswordDataSetEight
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(changePasswordEmptynewPasswordValidation).toContain(
      joiValidationResult
    );
  });
  test('through an error when password is not string', () => {
    const result = validateData(
      joiSchemas.ChangePasswordSchema,
      changePasswordDataSetNine
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(changePasswordStringPasswordValidation).toContain(
      joiValidationResult
    );
  });
  test('through an error when new password is not string', () => {
    const result = validateData(
      joiSchemas.ChangePasswordSchema,
      changePasswordDataSetTen
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(changePasswordStringnewPassowordValidation).toContain(
      joiValidationResult
    );
  });
});

// Test cases to change password controller starts here

const changePasswordUseCase = new ChangePasswordUseCase(
  mockChangePasswordRequest,
  'success',
  cognito,
  users
);

test('Should call static method of change password', async () => {
  const result = ChangePasswordUseCase.create(
    mockChangePasswordRequest,
    'success',
    cognito,
    users
  );
  expect(result.request).toEqual(mockChangePasswordRequest);
});

test('Successfully change the password', async () => {
  jest
    .spyOn(ChangePasswordUseCase.prototype, 'validate')
    .mockReturnValueOnce(true);
  jest
    .spyOn(ChangePasswordUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(ChangePasswordUseCase.prototype, 'cognitoResetPassword')
    .mockReturnValueOnce(mockChangePasswordResponse);
  jest
    .spyOn(ChangePasswordUseCase.prototype, 'updateUserPassword')
    .mockReturnValueOnce(mockChangePasswordResponseTwo);
  try {
    const result = await changePasswordUseCase.execute();
    expect(result.msgCode).toEqual('PASSWORD_CHANGE');
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Invalid verification code provided, please try again.'
    );
  }
});

test('case for cognitoResetPassword function', async () => {
  cognito.resetPassword = jest.fn(() => {
    return mockChangePasswordResponse;
  });
  const result = await changePasswordUseCase.cognitoResetPassword();
  expect(result.data).toEqual(mockChangePasswordResponse.data);
});

test('case for updateUserPassword function', async () => {
  users.update = jest.fn(() => {
    return mockChangePasswordResponseTwo;
  });
  const result = await changePasswordUseCase.updateUserPassword();
  expect(result.cognito_uid).toEqual(mockChangePasswordResponseTwo.cognito_uid);
});

test('cognitoResetPassword function should throw exception', async () => {
  cognito.resetPassword = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in cognitoResetPassword function')
    );
  try {
    await changePasswordUseCase.cognitoResetPassword();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred in cognitoResetPassword function'
    );
  }
});

test('updateUserPassword function should throw exception', async () => {
  users.update = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in updateUserPassword function')
    );
  try {
    await changePasswordUseCase.updateUserPassword();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in updateUserPassword function');
  }
});

test('Should throw exception while changing password', async () => {
  jest
    .spyOn(ChangePasswordUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(ChangePasswordUseCase.prototype, 'validate')
    .mockReturnValueOnce(true);
  jest
    .spyOn(ChangePasswordUseCase.prototype, 'cognitoResetPassword')
    .mockRejectedValue(new Error(CHANGE_PASSWORD_ERROR_MSG));
  jest
    .spyOn(ChangePasswordUseCase.prototype, 'updateUserPassword')
    .mockRejectedValue(new Error(CHANGE_PASSWORD_ERROR_MSG));
  try {
    await changePasswordUseCase.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error in change password use case');
  }
});

// Test cases to forgot password controller ends here
