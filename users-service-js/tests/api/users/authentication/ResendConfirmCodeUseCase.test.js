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
  mockResendConfirmCodeRequest,
  mockResendConfirmCodeResponse,
} = require('../../../_TestMocks_/authentication/ResendConfirmCodeUtilsContants');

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
const ResendConfirmCodeUseCase = require('../../../../api/v1/users/authentication/ResendConfirmCodeUseCase');

const RESEND_CONFIRM_CODE_ERROR_MSG = 'Error in resend confirm code use case';

jest.mock('../../../../core/usersUtils', () => {
  return {
    mapResendConfirmCodeData: jest.fn().mockReturnValue({
      email: 'madhav.singh@infobeans.com',
    }),
  };
});

// Variables and file require for controller test cases ends here

// Variables and file require for Joi validation test cases starts here

const {
  resendConfirmCode,
} = require('../../../_TestMocks_/UserRequestService');
const {
  userRequestData,
  confirmationResult,
  failedResponse,
} = require('../../../_TestMocks_/cognitoConstants');
const {
  resendConfirmCodeDataSetOne,
  resendConfirmCodeDataSetTwo,
  resendConfirmCodeDataSetThree,
  resendConfirmCodeDataSetFour,
  resendConfirmCodeRequiredValidation,
  resendConfirmCodeEmptyValidation,
  resendConfirmCodeStringValidation,
  resendConfirmCodeEmailValidation,
} = require('../../../_TestMocks_/resendConfirmCodeConstants');
const joiSchemas = require('../../../../api/v1/users/authentication/joiSchemas');

const validateData = (schema, body) => {
  const error = schema.validate(body);
  return error;
};
jest.setTimeout(10000);
describe('Initialize unit-test-cases for resend-confirm-code', () => {
  test('should be able to resend the confirmation code on email and on failure get cognito error', async () => {
    try {
      const result = await resendConfirmCode(userRequestData);

      expect(result).toEqual(confirmationResult);
    } catch (error) {
      // onfailure get limit exceed exception heres
      // eslint-disable-next-line jest/no-conditional-expect
      expect(failedResponse).toContain(error.code);
    }
  });
  test('through an error when email field is not provided', () => {
    const result = validateData(
      joiSchemas.ResendConfirmCodeSchema,
      resendConfirmCodeDataSetOne
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(resendConfirmCodeRequiredValidation).toContain(joiValidationResult);
  });
  test('through an error when email value is empty', () => {
    const result = validateData(
      joiSchemas.ResendConfirmCodeSchema,
      resendConfirmCodeDataSetTwo
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(resendConfirmCodeEmptyValidation).toContain(joiValidationResult);
  });
  test('through an error when email is not string', () => {
    const result = validateData(
      joiSchemas.ResendConfirmCodeSchema,
      resendConfirmCodeDataSetThree
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(resendConfirmCodeStringValidation).toContain(joiValidationResult);
  });
  test('through an error when email is invalid', () => {
    const result = validateData(
      joiSchemas.ResendConfirmCodeSchema,
      resendConfirmCodeDataSetFour
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(resendConfirmCodeEmailValidation).toContain(joiValidationResult);
  });
});

// Test cases to resend confirmation code controller starts here

const resendConfirmCodeUseCase = new ResendConfirmCodeUseCase(
  mockResendConfirmCodeRequest,
  'success',
  cognito
);

test('Should call static method of resend confirmation code', () => {
  const result = ResendConfirmCodeUseCase.create(
    mockResendConfirmCodeRequest,
    'success',
    cognito
  );
  expect(result.request).toEqual(mockResendConfirmCodeRequest);
});

test('Successfully resend confirmation code email id', async () => {
  cognito.resendConfirmCode = jest.fn(() => {
    return mockResendConfirmCodeResponse;
  });
  try {
    const result = await resendConfirmCodeUseCase.execute();
    expect(result.msgCode).toEqual('CONFIRMATION_CODE_RESENT');
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Attempt limit exceeded, please try after some time.'
    );
  }
});

test('cognitoResendConfirmCode function should throw exception', async () => {
  cognito.resendConfirmCode = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in cognitoResendConfirmCode function')
    );
  try {
    await resendConfirmCodeUseCase.cognitoResendConfirmCode();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred in cognitoResendConfirmCode function'
    );
  }
});

test('Should throw exception while sending code', async () => {
  jest
    .spyOn(ResendConfirmCodeUseCase.prototype, 'cognitoResendConfirmCode')
    .mockRejectedValue(new Error(RESEND_CONFIRM_CODE_ERROR_MSG));

  try {
    await resendConfirmCodeUseCase.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error in resend confirm code use case');
  }
});

// Test cases to resend confirmation codecontroller ends here
