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
  mockConfirmSignUpRequest,
  mockConfirmSignUpResponse,
} = require('../../../_TestMocks_/authentication/ConfirmSignUpUtilsConstants');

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

const ConfirmSignUpUseCase = require('../../../../api/v1/users/authentication/ConfirmSignUpUseCase');

jest.mock('../../../../core/usersUtils', () => {
  return {
    mapConfirmSignUpRequestData: jest.fn().mockReturnValue({
      email: 'madhav.singh@infobeans.com',
      code: '156888',
    }),
    mapConfirmSignupData: jest.fn().mockReturnValue({
      cognito_uid: 'de6c2fdf-3800-4b0c-b569-e5a4a6458624',
      status: 'CONFIRMED',
    }),
  };
});

const CONFIRM_PASSWORD_ERROR_MSG = 'Error in confirm account use case';

// Variables and file require for controller test cases ends here

// Variables and file require for JOi validation test cases starts here
const {
  confirmSignUpByCode,
} = require('../../../_TestMocks_/UserRequestService');
const {
  userRequestData,
  successResponse,
  failedResponse,
} = require('../../../_TestMocks_/cognitoConstants');
const {
  confirmSignupDataSetOne,
  confirmSignupDataSetTwo,
  confirmSignupDataSetThree,
  confirmSignupDataSetFour,
  confirmSignupDataSetFive,
  confirmSignupDataSetSix,
  confirmSignupDataSetSeven,
  confirmSignupRequiredEmailValidation,
  confirmSignupEmptyEmailValidation,
  confirmSignupStringEmailValidation,
  confirmSignupEmailValidation,
  confirmSignupRequiredcodeValidation,
  confirmSignupEmptycodeValidation,
  confirmSignupStringcodeValidation,
} = require('../../../_TestMocks_/confirmSignupConstants');
const joiSchemas = require('../../../../api/v1/users/authentication/joiSchemas');

const validateData = (schema, body) => {
  const error = schema.validate(body);
  return error;
};
jest.setTimeout(10000);
describe('Initialize unit-test-cases for confirm-signup', () => {
  test('onSuccess your account will be activated and on failure get cognito error', async () => {
    try {
      const result = await confirmSignUpByCode(userRequestData);
      expect(result).toEqual(successResponse);
    } catch (error) {
      // multiple exception handled here
      // eslint-disable-next-line jest/no-conditional-expect
      expect(failedResponse).toContain(error.code);
    }
  });
  test('through an error when email field is not provided', () => {
    const result = validateData(
      joiSchemas.ConfirmSignUpSchema,
      confirmSignupDataSetOne
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(confirmSignupRequiredEmailValidation).toContain(joiValidationResult);
  });
  test('through an error when email value is empty', () => {
    const result = validateData(
      joiSchemas.ConfirmSignUpSchema,
      confirmSignupDataSetTwo
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(confirmSignupEmptyEmailValidation).toContain(joiValidationResult);
  });
  test('through an error when email is not string', () => {
    const result = validateData(
      joiSchemas.ConfirmSignUpSchema,
      confirmSignupDataSetThree
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(confirmSignupStringEmailValidation).toContain(joiValidationResult);
  });
  test('through an error when email is invalid', () => {
    const result = validateData(
      joiSchemas.ConfirmSignUpSchema,
      confirmSignupDataSetFour
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(confirmSignupEmailValidation).toContain(joiValidationResult);
  });
  test('through an error when code field is empty', () => {
    const result = validateData(
      joiSchemas.ConfirmSignUpSchema,
      confirmSignupDataSetFive
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(confirmSignupRequiredcodeValidation).toContain(joiValidationResult);
  });
  test('through an error when code is not provided', () => {
    const result = validateData(
      joiSchemas.ConfirmSignUpSchema,
      confirmSignupDataSetSix
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(confirmSignupEmptycodeValidation).toContain(joiValidationResult);
  });

  test('through an error when code is not string', () => {
    const result = validateData(
      joiSchemas.ConfirmSignUpSchema,
      confirmSignupDataSetSeven
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(confirmSignupStringcodeValidation).toContain(joiValidationResult);
  });
});

// Test cases to confirm password controller starts here

const confirmSignUpUseCase = new ConfirmSignUpUseCase(
  mockConfirmSignUpRequest,
  'success',
  cognito,
  users
);

test('Should call static method of confirm password', () => {
  const result = ConfirmSignUpUseCase.create(
    mockConfirmSignUpRequest,
    'success',
    cognito,
    users
  );
  expect(result.request).toEqual(mockConfirmSignUpRequest);
});

test('Successfully confirm account by code', async () => {
  cognito.confirmSignUpByCode = jest.fn(() => {
    return mockConfirmSignUpResponse;
  });

  cognito.getUserDetails = jest.fn(() => {
    return mockConfirmSignUpResponse;
  });

  users.update = jest.fn(() => {
    return [1];
  });
  try {
    const result = await confirmSignUpUseCase.execute();
    expect(result.msgCode).toEqual('CONFIRM_ACCOUNT');
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Invalid verification code provided, please try again.'
    );
  }
});

test('cognitoConfirmSignUpByCode function should throw exception', async () => {
  cognito.confirmSignUpByCode = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in cognitoConfirmSignUpByCode function')
    );
  try {
    await confirmSignUpUseCase.cognitoConfirmSignUpByCode();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred in cognitoConfirmSignUpByCode function'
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
    await confirmSignUpUseCase.cognitoGetUserDetails();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred in cognitoGetUserDetails function'
    );
  }
});

test('updateUserStatus function should throw exception', async () => {
  users.update = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in updateUserStatus function')
    );
  try {
    await confirmSignUpUseCase.updateUserStatus();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in updateUserStatus function');
  }
});

test('Should throw exception while confirming account', async () => {
  jest
    .spyOn(ConfirmSignUpUseCase.prototype, 'cognitoConfirmSignUpByCode')
    .mockRejectedValue(new Error(CONFIRM_PASSWORD_ERROR_MSG));

  jest
    .spyOn(ConfirmSignUpUseCase.prototype, 'cognitoGetUserDetails')
    .mockRejectedValue(new Error(CONFIRM_PASSWORD_ERROR_MSG));

  jest
    .spyOn(ConfirmSignUpUseCase.prototype, 'updateUserStatus')
    .mockRejectedValue(new Error(CONFIRM_PASSWORD_ERROR_MSG));

  try {
    await confirmSignUpUseCase.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error in confirm account use case');
  }
});
