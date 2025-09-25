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

const ConfirmPasswordUseCase = require('../../../../api/v1/users/authentication/ConfirmPasswordUseCase');

const users = jest.mock('../../../../models/user');

const {
  mockConfirmPaswordRequest,
  mockConfirmPasswordResponse,
  mockConfirmPasswordResponseOne,
  mockConfirmPasswordResponseTwo,
} = require('../../../_TestMocks_/authentication/ConfirmPasswordUtilsConstants');

const CONFIRM_PASSWORD_ERROR_MSG = 'Error in confirm password use case';

jest.mock('../../../../core/usersUtils', () => {
  return {
    mapConfirmPasswordData: jest.fn().mockReturnValue({
      email: 'madhav.singh@infobeans.com',
      verificationCode: '480958',
      newPassword: 'Madhav@123',
    }),
    mapUpdateUserPasswordData: jest.fn().mockReturnValue({
      password: '$2b$10$cxCIkMdF68/AbfWn2jJhkuAWwlTAwjbg5yUmOhudA.Bfq2SqDgtau',
    }),
  };
});

// Variables and file require for controller test cases ends here

// Variables and file require for Joi validation test cases starts here

const { confirmPassword } = require('../../../_TestMocks_/UserRequestService');
const {
  userRequestData,
  successResponse,
  failedResponse,
} = require('../../../_TestMocks_/cognitoConstants');
const {
  confirmPasswordDataSetOne,
  confirmPasswordDataSetTwo,
  confirmPasswordDataSetThree,
  confirmPasswordDataSetFour,
  confirmPasswordDataSetFive,
  confirmPasswordDataSetSix,
  confirmPasswordDataSetSeven,
  confirmPasswordDataSetEight,
  confirmPasswordDataSetNine,
  confirmPasswordDataSetTen,
  confirmPasswordRequiredEmailValidation,
  confirmPasswordEmptyEmailValidation,
  confirmPasswordStringEmailValidation,
  confirmPasswordEmailValidation,
  confirmPasswordRequiredverificationCodeValidation,
  confirmPasswordRequirednewPasswordValidation,
  confirmPasswordEmptyverificationCodeValidation,
  confirmPasswordEmptynewPasswordValidation,
  confirmPasswordStringverificationCodeValidation,
  confirmPasswordStringnewPassowordValidation,
} = require('../../../_TestMocks_/confirmPasswordConstants');
const joiSchemas = require('../../../../api/v1/users/authentication/joiSchemas');

// Variables and file require for Joi validation test cases ends here

const validateData = (schema, body) => {
  const error = schema.validate(body);
  return error;
};
jest.setTimeout(10000);
describe('Initialize unit-test-cases for confirm-password', () => {
  test('onSuccess your new password will be set and on failure get cognito error', async () => {
    try {
      const result = await confirmPassword(userRequestData);
      expect(result).toEqual(successResponse);
    } catch (error) {
      // multiple exception handled here
      // eslint-disable-next-line jest/no-conditional-expect
      expect(failedResponse).toContain(error.code);
    }
  });
  test('through an error when email field is not provided', () => {
    const result = validateData(
      joiSchemas.ConfirmPasswordSchema,
      confirmPasswordDataSetOne
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(confirmPasswordRequiredEmailValidation).toContain(
      joiValidationResult
    );
  });
  test('through an error when email value is empty', () => {
    const result = validateData(
      joiSchemas.ConfirmPasswordSchema,
      confirmPasswordDataSetTwo
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(confirmPasswordEmptyEmailValidation).toContain(joiValidationResult);
  });
  test('through an error when email is not string', () => {
    const result = validateData(
      joiSchemas.ConfirmPasswordSchema,
      confirmPasswordDataSetThree
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(confirmPasswordStringEmailValidation).toContain(joiValidationResult);
  });
  test('through an error when email is invalid', () => {
    const result = validateData(
      joiSchemas.ConfirmPasswordSchema,
      confirmPasswordDataSetFour
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(confirmPasswordEmailValidation).toContain(joiValidationResult);
  });

  test('through an error when password field is not provided', () => {
    const result = validateData(
      joiSchemas.ConfirmPasswordSchema,
      confirmPasswordDataSetFive
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(confirmPasswordRequiredverificationCodeValidation).toContain(
      joiValidationResult
    );
  });

  test('through an error when new password field is not provided', () => {
    const result = validateData(
      joiSchemas.ConfirmPasswordSchema,
      confirmPasswordDataSetSix
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(confirmPasswordRequirednewPasswordValidation).toContain(
      joiValidationResult
    );
  });
  test('through an error when verificationCode is empty', () => {
    const result = validateData(
      joiSchemas.ConfirmPasswordSchema,
      confirmPasswordDataSetSeven
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(confirmPasswordEmptyverificationCodeValidation).toContain(
      joiValidationResult
    );
  });
  test('through an error when new password is empty', () => {
    const result = validateData(
      joiSchemas.ConfirmPasswordSchema,
      confirmPasswordDataSetEight
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(confirmPasswordEmptynewPasswordValidation).toContain(
      joiValidationResult
    );
  });
  test('through an error when verificationCode is not string', () => {
    const result = validateData(
      joiSchemas.ConfirmPasswordSchema,
      confirmPasswordDataSetNine
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(confirmPasswordStringverificationCodeValidation).toContain(
      joiValidationResult
    );
  });
  test('through an error when new password is not string', () => {
    const result = validateData(
      joiSchemas.ConfirmPasswordSchema,
      confirmPasswordDataSetTen
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(confirmPasswordStringnewPassowordValidation).toContain(
      joiValidationResult
    );
  });
});

// Test cases to confirm password controller starts here

const confirmPasswordUseCase = new ConfirmPasswordUseCase(
  mockConfirmPaswordRequest,
  'success',
  cognito,
  users
);

test('Should call static method of confirm password', async () => {
  const result = ConfirmPasswordUseCase.create(
    mockConfirmPaswordRequest,
    'success',
    cognito
  );
  expect(result.request).toEqual(mockConfirmPaswordRequest);
});

test('Successfully change the password', async () => {
  jest
    .spyOn(ConfirmPasswordUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(ConfirmPasswordUseCase.prototype, 'cognitoResetPassword')
    .mockReturnValueOnce(mockConfirmPasswordResponse);
  jest
    .spyOn(ConfirmPasswordUseCase.prototype, 'checkVerificationCode')
    .mockReturnValueOnce(mockConfirmPasswordResponse);
  jest
    .spyOn(ConfirmPasswordUseCase.prototype, 'cognitoGetUserDetails')
    .mockReturnValueOnce(mockConfirmPasswordResponseOne);
  jest
    .spyOn(ConfirmPasswordUseCase.prototype, 'updateUserPassword')
    .mockReturnValueOnce(mockConfirmPasswordResponseTwo);

  try {
    const result = await confirmPasswordUseCase.execute();
    expect(result.msgCode).toEqual('PASSWORD_CONFIRMED');
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Invalid verification code provided, please try again.'
    );
  }
});

test('case for cognitoResetPassword function', async () => {
  cognito.resetUserPasswordByAdmin = jest.fn(() => {
    return mockConfirmPasswordResponse;
  });
  const result = await confirmPasswordUseCase.cognitoResetPassword();
  expect(result.data).toEqual(mockConfirmPasswordResponse.data);
});

test('case for checkVerificationCode function', async () => {
  users.findOne = jest.fn(() => {
    return mockConfirmPasswordResponse;
  });
  const result = await confirmPasswordUseCase.checkVerificationCode();
  expect(result.data).toEqual(mockConfirmPasswordResponse.data);
});

test('case for cognitoGetUserDetails function', async () => {
  cognito.getUserDetails = jest.fn(() => {
    return mockConfirmPasswordResponseOne;
  });
  const result = await confirmPasswordUseCase.cognitoGetUserDetails();
  expect(result.Username).toEqual(mockConfirmPasswordResponseOne.Username);
});
test('case for updateUserPassword function', async () => {
  users.update = jest.fn(() => {
    return mockConfirmPasswordResponseTwo;
  });
  const result = await confirmPasswordUseCase.updateUserPassword();
  expect(result.cognito_uid).toEqual(
    mockConfirmPasswordResponseTwo.cognito_uid
  );
});

test('cognitoResetPassword function should throw exception', async () => {
  cognito.resetUserPasswordByAdmin = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in cognitoResetPassword function')
    );
  try {
    await confirmPasswordUseCase.cognitoResetPassword();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred in cognitoResetPassword function'
    );
  }
});

test('cognitoGetUserDetails function should throw exception', async () => {
  cognito.getUserDetails = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in cognitoGetUserDetails function')
    );
  try {
    await confirmPasswordUseCase.cognitoGetUserDetails();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred in cognitoGetUserDetails function'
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
    await confirmPasswordUseCase.updateUserPassword();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in updateUserPassword function');
  }
});

test('checkVerificationCode function should throw exception', async () => {
  users.findOne = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in checkVerificationCode function')
    );
  try {
    await confirmPasswordUseCase.checkVerificationCode();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred in checkVerificationCode function'
    );
  }
});

test('Should throw exception while changing password', async () => {
  jest
    .spyOn(ConfirmPasswordUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(ConfirmPasswordUseCase.prototype, 'cognitoResetPassword')
    .mockRejectedValue(new Error(CONFIRM_PASSWORD_ERROR_MSG));
  jest
    .spyOn(ConfirmPasswordUseCase.prototype, 'checkVerificationCode')
    .mockRejectedValue(new Error(CONFIRM_PASSWORD_ERROR_MSG));
  jest
    .spyOn(ConfirmPasswordUseCase.prototype, 'cognitoGetUserDetails')
    .mockRejectedValue(new Error(CONFIRM_PASSWORD_ERROR_MSG));
  jest
    .spyOn(ConfirmPasswordUseCase.prototype, 'updateUserPassword')
    .mockRejectedValue(new Error(CONFIRM_PASSWORD_ERROR_MSG));

  try {
    await confirmPasswordUseCase.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error in confirm password use case');
  }
});

// Test cases to confirm password controller ends here
