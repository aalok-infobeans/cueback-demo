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
  mockSignUpRequest,
  cognitoSignupResponse,
  cognitoGetUserDetailsResponse,
  createUserResponseData,
  cognitoAddUserIntoGroupResponse,
} = require('../../../_TestMocks_/authentication/SignUpUtilsConstants');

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
jest.mock('../../../../config/config', () => {
  return jest.fn();
});

const SIGNUP_ERROR = 'Error occured in signup use case';

const users = jest.mock('../../../../models/user');

jest.mock('../../../../config/config', () => {
  return {
    envData: {
      HASH_CUSTOM_ALLOWED_CODE: 'jkl1234567890xyz',
      HASH_CODE_LENGTH: 10,
    },
  };
});

const SignUpUseCase = require('../../../../api/v1/users/authentication/SignUpUseCase');

jest.mock('../../../../core/usersUtils', () => {
  return {
    mapSignUpRequestData: jest.fn().mockReturnValue({
      email: 'madhav.singh@infobeans.com',
      password: 'Madhav@123',
      firstName: 'Madhav',
      lastName: 'Singh',
      birthYear: '1998',
      authRedirectURL: 'http://locahost:8000/accounts',
    }),
    mapSignUpResponseData: jest.fn().mockReturnValue({
      username: 'madhav.singh@infobeans.com',
      userConfirmed: false,
      userSub: '4072d7ab-a4ad-4a77-960a-5f04e839251c',
    }),
  };
});

// Variables and file require for controller test cases ends here

// Variables and file require for Joi validation test cases starts here

const { signUp } = require('../../../_TestMocks_/UserRequestService');
const {
  userRequestData,
  userSignUpSuccessResponse,
  failedResponse,
} = require('../../../_TestMocks_/cognitoConstants');

const {
  signUpDataSetOne,
  signUpDataSetTwo,
  signUpDataSetThree,
  signUpDataSetFour,
  signUpDataSetFive,
  signUpDataSetSix,
  signUpDataSetSeven,
  signUpDataSetNine,
  signUpDataSetTen,
  signUpDataSetTwelve,
  signUpDataSetThirteen,
  signUpDataSetFifteen,
  signUpRequiredEmailValidation,
  signUpEmptyEmailValidation,
  signUpStringEmailValidation,
  signUpEmailValidation,
  signUpRequiredPasswordValidation,
  signUpEmptyPasswordValidation,
  signUpStringPasswordValidation,
  signUpStringfirstNameValidation,
  signUpEmptyfirstNameValidation,
  signUpEmptylastNameValidation,
  signUpStringlastNameValidation,
  signUpEmptybirthYearValidation,
} = require('../../../_TestMocks_/signUpConstants');

const joiSchemas = require('../../../../api/v1/users/authentication/joiSchemas');

const validateData = (schema, body) => {
  const error = schema.validate(body);
  return error;
};
jest.setTimeout(10000);
describe('Initialize unit-test-cases for signup', () => {
  test('should create a new user in cognito user pool on success and on failure get validation error', async () => {
    try {
      const result = await signUp(userRequestData);
      expect(result).toEqual(userSignUpSuccessResponse);
    } catch (error) {
      // multiple exception handled here
      // eslint-disable-next-line jest/no-conditional-expect
      expect(failedResponse).toContain(error.code);
    }
  });
  test('through an error when email field is not provided', () => {
    const result = validateData(joiSchemas.SignUpUserSchema, signUpDataSetOne);
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(signUpRequiredEmailValidation).toContain(joiValidationResult);
  });
  test('through an error when email value is empty', () => {
    const result = validateData(joiSchemas.SignUpUserSchema, signUpDataSetTwo);
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(signUpEmptyEmailValidation).toContain(joiValidationResult);
  });
  test('through an error when email is not string', () => {
    const result = validateData(
      joiSchemas.SignUpUserSchema,
      signUpDataSetThree
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(signUpStringEmailValidation).toContain(joiValidationResult);
  });
  test('through an error when email is invalid', () => {
    const result = validateData(joiSchemas.SignUpUserSchema, signUpDataSetFour);
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(signUpEmailValidation).toContain(joiValidationResult);
  });

  test('through an error when password field is not provided', () => {
    const result = validateData(joiSchemas.SignUpUserSchema, signUpDataSetFive);
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(signUpRequiredPasswordValidation).toContain(joiValidationResult);
  });
  test('through an error when password is empty', () => {
    const result = validateData(joiSchemas.SignUpUserSchema, signUpDataSetSix);
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(signUpEmptyPasswordValidation).toContain(joiValidationResult);
  });
  test('through an error when password is not string', () => {
    const result = validateData(
      joiSchemas.SignUpUserSchema,
      signUpDataSetSeven
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(signUpStringPasswordValidation).toContain(joiValidationResult);
  });
  test('through an error when firstName is empty', () => {
    const result = validateData(joiSchemas.SignUpUserSchema, signUpDataSetNine);
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(signUpEmptyfirstNameValidation).toContain(joiValidationResult);
  });
  test('through an error when firstName is not string', () => {
    const result = validateData(joiSchemas.SignUpUserSchema, signUpDataSetTen);
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(signUpStringfirstNameValidation).toContain(joiValidationResult);
  });
  test('through an error when lastName is empty', () => {
    const result = validateData(
      joiSchemas.SignUpUserSchema,
      signUpDataSetTwelve
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(signUpEmptylastNameValidation).toContain(joiValidationResult);
  });
  test('through an error when lastName is not string', () => {
    const result = validateData(
      joiSchemas.SignUpUserSchema,
      signUpDataSetThirteen
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(signUpStringlastNameValidation).toContain(joiValidationResult);
  });
  test('through an error when birthYear is empty', () => {
    const result = validateData(
      joiSchemas.SignUpUserSchema,
      signUpDataSetFifteen
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(signUpEmptybirthYearValidation).toContain(joiValidationResult);
  });
});

// Test cases of sign up controller starts here

const signUpUseCase = new SignUpUseCase(
  mockSignUpRequest,
  'success',
  cognito,
  users,
  emailService
);

test('Should call static method of sign up', () => {
  const result = SignUpUseCase.create(
    mockSignUpRequest,
    'success',
    cognito,
    users,
    emailService
  );
  expect(result.request).toEqual(mockSignUpRequest);
});

test('case for cognitoSignUp function', async () => {
  cognito.signUp = jest.fn(() => {
    return cognitoSignupResponse;
  });
  const result = await signUpUseCase.cognitoSignUp();
  expect(result.userSub).toEqual(cognitoSignupResponse.userSub);
});

test('cognitoSignUp function should throw error', async () => {
  cognito.signUp = jest
    .fn()
    .mockRejectedValueOnce(new Error('Error occurred in cognitoSignUp'));
  try {
    await signUpUseCase.cognitoSignUp();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in cognitoSignUp');
  }
});

test('case for cognitoGetUserDetails function', async () => {
  cognito.getUserDetails = jest.fn(() => {
    return cognitoGetUserDetailsResponse;
  });
  const result = await signUpUseCase.cognitoGetUserDetails();
  expect(result.Username).toEqual(cognitoGetUserDetailsResponse.Username);
});

test('cognitoGetUserDetails function should throw error', async () => {
  cognito.getUserDetails = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in cognitoGetUserDetails')
    );
  try {
    await signUpUseCase.cognitoGetUserDetails();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in cognitoGetUserDetails');
  }
});

test('case for createNewUser function', async () => {
  users.create = jest.fn(() => {
    return createUserResponseData;
  });
  const result = await signUpUseCase.createNewUser();
  expect(result.cognito_uid).toEqual(createUserResponseData.cognito_uid);
});

test('createNewUser function should throw error', async () => {
  users.create = jest
    .fn()
    .mockRejectedValueOnce(new Error('Error occurred in createNewUser'));
  try {
    await signUpUseCase.createNewUser();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in createNewUser');
  }
});

test('case for cognitoAddUserIntoGroup function', async () => {
  cognito.addUserIntoGroup = jest.fn(() => {
    return cognitoAddUserIntoGroupResponse;
  });
  const result = await signUpUseCase.cognitoAddUserIntoGroup();
  expect(result).toEqual(cognitoAddUserIntoGroupResponse);
});

test('cognitoAddUserIntoGroup function should throw error', async () => {
  cognito.addUserIntoGroup = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in cognitoAddUserIntoGroup')
    );
  try {
    await signUpUseCase.cognitoAddUserIntoGroup();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in cognitoAddUserIntoGroup');
  }
});

test('case for checkUserExist function', async () => {
  users.findOne = jest.fn(() => {
    return true;
  });
  const result = await signUpUseCase.checkUserExist();
  expect(result).toEqual(true);
});

test('checkUserExist function should throw exception', async () => {
  users.findOne = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in checkUserExist function')
    );
  try {
    await signUpUseCase.checkUserExist();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in checkUserExist function');
  }
});

test('case for getAllUsers function', async () => {
  users.findAll = jest.fn(() => {
    return true;
  });
  const result = await signUpUseCase.getAllUsers();
  expect(result).toEqual(true);
});

test('getAllUsers function should throw exception', async () => {
  users.findAll = jest
    .fn()
    .mockRejectedValueOnce(new Error('Error occurred in getAllUsers function'));
  try {
    await signUpUseCase.getAllUsers();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in getAllUsers function');
  }
});

test('case for updateUserData function', async () => {
  users.update = jest.fn(() => {
    return true;
  });
  const result = await signUpUseCase.updateUserData();
  expect(result).toEqual(true);
});

test('updateUserData function should throw exception', async () => {
  users.update = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in updateUserData function')
    );
  try {
    await signUpUseCase.updateUserData();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in updateUserData function');
  }
});

test('Should throw exception while signup', async () => {
  jest
    .spyOn(SignUpUseCase.prototype, 'cognitoSignUp')
    .mockRejectedValue(new Error(SIGNUP_ERROR));
  jest
    .spyOn(SignUpUseCase.prototype, 'cognitoGetUserDetails')
    .mockRejectedValue(new Error(SIGNUP_ERROR));
  jest
    .spyOn(SignUpUseCase.prototype, 'createNewUser')
    .mockRejectedValue(new Error(SIGNUP_ERROR));
  jest
    .spyOn(SignUpUseCase.prototype, 'checkUserExist')
    .mockRejectedValue(new Error(SIGNUP_ERROR));
  jest
    .spyOn(SignUpUseCase.prototype, 'cognitoAddUserIntoGroup')
    .mockRejectedValue(new Error(SIGNUP_ERROR));
  try {
    await signUpUseCase.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occured in signup use case');
  }
});

// Test cases of sign up controller starts here
