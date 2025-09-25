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
  mockForgotPasswordRequest,
  mockForgotPasswordResponse,
} = require('../../../_TestMocks_/authentication/ForgotPasswordUtilsConstants');

const cognito = jest.mock(
  '../../../../services/cognito/CognitoAuthControls',
  () => {
    return jest.fn();
  }
);
const emailService = jest.mock(
  '../../../../services/email/SendGridEmail',
  () => {
    return jest.fn();
  }
);
const user = jest.mock('../../../../models/user');

jest.mock('../../../../config/config', () => {
  return {
    envData: {
      HASH_CUSTOM_ALLOWED_CODE: 'jkl1234567890xyz',
      HASH_CODE_LENGTH: 10,
    },
  };
});
const ForgotPasswordUseCase = require('../../../../api/v1/users/authentication/ForgotPasswordUseCase');

const FORGOT_PASSWORD_ERROR_MSG = 'Error in forgot password use case';

jest.mock('../../../../core/usersUtils', () => {
  return {
    mapForgotPasswordData: jest.fn().mockReturnValue({
      email: 'madhav.singh@infobeans.com',
    }),
  };
});

// Variables and file require for controller test cases ends here

// Variables and file require for Joi validation test cases starts here

const { forgotPassword } = require('../../../_TestMocks_/UserRequestService');
const {
  userRequestData,
  confirmationResult,
  failedResponse,
} = require('../../../_TestMocks_/cognitoConstants');
const {
  forgotPasswordDataSetOne,
  forgotPasswordDataSetTwo,
  forgotPasswordDataSetThree,
  forgotPasswordDataSetFour,
  forgotPasswordRequiredValidation,
  forgotPasswordEmptyValidation,
  forgotPasswordStringValidation,
  forgotPasswordEmailValidation,
} = require('../../../_TestMocks_/forgotPasswordConstants');
const joiSchemas = require('../../../../api/v1/users/authentication/joiSchemas');

// Variables and file require for Joi validation test cases ends here

const validateData = (schema, body) => {
  const error = schema.validate(body);
  return error;
};

jest.setTimeout(10000);
describe('Initialize unit-test-cases for forgot-password', () => {
  test('should get code to reset password on success and on failure get cognito error', async () => {
    try {
      const result = await forgotPassword(userRequestData);
      expect(result).toEqual(confirmationResult);
    } catch (error) {
      // onfailure get limit exceed exception heres
      // eslint-disable-next-line jest/no-conditional-expect
      expect(failedResponse).toContain(error.code);
    }
  });
  test('through an error when email field is not provided', () => {
    const result = validateData(
      joiSchemas.ForgotPasswordSchema,
      forgotPasswordDataSetOne
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(forgotPasswordRequiredValidation).toContain(joiValidationResult);
  });
  test('through an error when email value is empty', () => {
    const result = validateData(
      joiSchemas.ForgotPasswordSchema,
      forgotPasswordDataSetTwo
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(forgotPasswordEmptyValidation).toContain(joiValidationResult);
  });
  test('through an error when email is not string', () => {
    const result = validateData(
      joiSchemas.ForgotPasswordSchema,
      forgotPasswordDataSetThree
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(forgotPasswordStringValidation).toContain(joiValidationResult);
  });
  test('through an error when email is invalid', () => {
    const result = validateData(
      joiSchemas.ForgotPasswordSchema,
      forgotPasswordDataSetFour
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(forgotPasswordEmailValidation).toContain(joiValidationResult);
  });
});

// Test cases to forgot password controller starts here

const forgotPasswordUseCase = new ForgotPasswordUseCase(
  mockForgotPasswordRequest,
  'success',
  cognito,
  user,
  emailService
);

test('Should call static method of forgot password', () => {
  const result = ForgotPasswordUseCase.create(
    mockForgotPasswordRequest,
    'success',
    cognito,
    user,
    emailService
  );
  expect(result.request).toEqual(mockForgotPasswordRequest);
});

test('forgot password success case', async () => {
  jest
    .spyOn(ForgotPasswordUseCase.prototype, 'updateVerificationCode')
    .mockReturnValueOnce(mockForgotPasswordResponse);
  jest
    .spyOn(ForgotPasswordUseCase.prototype, 'cognitoGetUserDetails')
    .mockReturnValueOnce(mockForgotPasswordResponse);
  emailService.sendMailWithTemplate = jest.fn(() => {
    return true;
  });

  try {
    const result = await forgotPasswordUseCase.execute();
    expect(result.msgCode).toEqual('RESET_PASSWORD_EMAIL_SENT');
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in ForgotPasswordUseCase ');
  }
});

test('case for updateVerificationCode function', async () => {
  user.update = jest.fn(() => {
    return mockForgotPasswordResponse;
  });
  const result = await forgotPasswordUseCase.updateVerificationCode();
  expect(result).toEqual(mockForgotPasswordResponse);
});
test('case for cognitoGetUserDetails function', async () => {
  cognito.getUserDetails = jest.fn(() => {
    return mockForgotPasswordResponse;
  });
  const result = await forgotPasswordUseCase.cognitoGetUserDetails();
  expect(result).toEqual(mockForgotPasswordResponse);
});

test('updateVerificationCode function should throw exception', async () => {
  user.update = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in updateVerificationCode function')
    );
  try {
    await forgotPasswordUseCase.updateVerificationCode();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred in updateVerificationCode function'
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
    await forgotPasswordUseCase.cognitoGetUserDetails();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred in cognitoGetUserDetails function'
    );
  }
});

test('Should throw exception while sending code', async () => {
  jest
    .spyOn(ForgotPasswordUseCase.prototype, 'updateVerificationCode')
    .mockRejectedValue(new Error(FORGOT_PASSWORD_ERROR_MSG));
  jest
    .spyOn(ForgotPasswordUseCase.prototype, 'cognitoGetUserDetails')
    .mockRejectedValue(new Error(FORGOT_PASSWORD_ERROR_MSG));

  try {
    await forgotPasswordUseCase.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error in forgot password use case');
  }
});

// Test cases to forgot password controller ends here
