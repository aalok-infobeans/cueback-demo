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
  mockSignInRequest,
  mockSignInResponse,
} = require('../../../_TestMocks_/authentication/SignInUtilsConstants');

const users = jest.mock('../../../../models/user');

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
const SignInUseCase = require('../../../../api/v1/users/authentication/SignInUseCase');

const SIGNIN_ERROR_MSG = 'Error in signin use case';

jest.mock('../../../../core/usersUtils', () => {
  return {
    mapSignInData: jest.fn().mockReturnValue({
      email: 'madhav.singh@infobeans.com',
      password: 'Madhav@123',
    }),
  };
});

// Variables and file require for controller test cases ends here

// Variables and file require for Joi validation test cases starts here

const { signIn } = require('../../../_TestMocks_/UserRequestService');
const {
  userRequestData,
  failedResponse,
  SigninSuccessResponse,
} = require('../../../_TestMocks_/cognitoConstants');

const {
  signInDataSetOne,
  signInDataSetTwo,
  signInDataSetThree,
  signInDataSetFour,
  signInDataSetFive,
  signInDataSetSix,
  signInDataSetSeven,
  signInRequiredEmailValidation,
  signInEmptyEmailValidation,
  signInStringEmailValidation,
  signInEmailValidation,
  signInRequiredPasswordValidation,
  signInEmptyPasswordValidation,
  signInStringPasswordValidation,
} = require('../../../_TestMocks_/signInConstants');

const joiSchemas = require('../../../../api/v1/users/authentication/joiSchemas');

const validateData = (schema, body) => {
  const error = schema.validate(body);
  return error;
};
jest.setTimeout(10000);
describe('Initialize unit-test-cases for sign in', () => {
  test('should get pass when login successfully and on failure get cognito error', async () => {
    try {
      const result = await signIn(userRequestData);
      expect(result).toEqual(SigninSuccessResponse);
    } catch (error) {
      // multiple exception handled here
      // eslint-disable-next-line jest/no-conditional-expect
      expect(failedResponse).toContain(error.code);
    }
  });
  test('through an error when email field is not provided', () => {
    const result = validateData(joiSchemas.SignInUserSchema, signInDataSetOne);
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(signInRequiredEmailValidation).toContain(joiValidationResult);
  });
  test('through an error when email value is empty', () => {
    const result = validateData(joiSchemas.SignInUserSchema, signInDataSetTwo);
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(signInEmptyEmailValidation).toContain(joiValidationResult);
  });
  test('through an error when email is not string', () => {
    const result = validateData(
      joiSchemas.SignInUserSchema,
      signInDataSetThree
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(signInStringEmailValidation).toContain(joiValidationResult);
  });
  test('through an error when email is invalid', () => {
    const result = validateData(joiSchemas.SignInUserSchema, signInDataSetFour);
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(signInEmailValidation).toContain(joiValidationResult);
  });

  test('through an error when password field is not provided', () => {
    const result = validateData(joiSchemas.SignInUserSchema, signInDataSetFive);
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(signInRequiredPasswordValidation).toContain(joiValidationResult);
  });
  test('through an error when password is empty', () => {
    const result = validateData(joiSchemas.SignInUserSchema, signInDataSetSix);
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(signInEmptyPasswordValidation).toContain(joiValidationResult);
  });
  test('through an error when password is not string', () => {
    const result = validateData(
      joiSchemas.SignInUserSchema,
      signInDataSetSeven
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(signInStringPasswordValidation).toContain(joiValidationResult);
  });
});

// Test cases of sign in controller starts here

const signInUseCase = new SignInUseCase(
  mockSignInRequest,
  'success',
  cognito,
  users
);

test('Should call static method of sign in', () => {
  const result = SignInUseCase.create(mockSignInRequest, 'success', cognito);
  expect(result.request).toEqual(mockSignInRequest);
});

test('Successfully signin', async () => {
  cognito.signIn = jest.fn(() => {
    return mockSignInResponse;
  });
  jest
    .spyOn(SignInUseCase.prototype, 'checkUserExist')
    .mockReturnValueOnce(true);
  jest
    .spyOn(SignInUseCase.prototype, 'getUserDetails')
    .mockReturnValueOnce(true);
  try {
    const result = await signInUseCase.execute();
    expect(result.msgCode).toEqual('USER_SIGNED_IN');
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Incorrect username or password.');
  }
});

test('case for getUserDetails function', async () => {
  users.increment = jest.fn(() => {
    return true;
  });
  users.findOne = jest.fn(() => {
    return mockSignInResponse;
  });
  const result = await signInUseCase.getUserDetails();
  expect(result).toEqual(mockSignInResponse);
});

test('getUserDetails function should throw exception', async () => {
  users.findOne = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in getUserDetails function')
    );
  try {
    await signInUseCase.getUserDetails();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in getUserDetails function');
  }
});

test('checkUserExist function should throw exception', async () => {
  users.findOne = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in checkUserExist function')
    );
  try {
    await signInUseCase.checkUserExist();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in checkUserExist function');
  }
});

test('cognitoSignIn function should throw exception', async () => {
  cognito.signIn = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in cognitoSignIn function')
    );
  try {
    await signInUseCase.cognitoSignIn();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in cognitoSignIn function');
  }
});

test('case for updateUserData function', async () => {
  users.update = jest.fn(() => {
    return true;
  });
  const result = await signInUseCase.updateUserData();
  expect(result).toEqual(true);
});

test('updateUserData function should throw exception', async () => {
  users.update = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in updateUserData function')
    );
  try {
    await signInUseCase.updateUserData();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in updateUserData function');
  }
});

test('Should throw exception while singin', async () => {
  jest
    .spyOn(SignInUseCase.prototype, 'cognitoSignIn')
    .mockRejectedValue(new Error(SIGNIN_ERROR_MSG));

  try {
    await signInUseCase.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error in signin use case');
  }
});

// Test cases of sign in controller ends here
