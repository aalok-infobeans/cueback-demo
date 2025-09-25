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
  mockAddCognitoUseRequest,
  mockAddCognitoUserSuccessResponse,
  mockAddCognitoUserResponse,
} = require('../../../_TestMocks_/authentication/AddCognitoUserUtilsConstants');

const cognito = jest.mock(
  '../../../../services/cognito/CognitoAuthControls',
  () => {
    return jest.fn();
  }
);
jest.mock('../../../../query/rawQuery', () => {
  return {
    updateUserProfilePicture: jest.fn().mockReturnValue(),
  };
});

const users = jest.mock('../../../../models/user');
jest.mock('../../../../config/config', () => {
  return {
    envData: {
      HASH_CUSTOM_ALLOWED_CODE: 'jkl1234567890xyz',
      HASH_CODE_LENGTH: 10,
    },
  };
});
const AddCognitoUserUseCase = require('../../../../api/v1/users/authentication/AddCognitoUserUseCase');

const ADD_COGNITO_USER_ERROR_MSG = 'Error in add cognito user use case';

jest.mock('../../../../core/usersUtils', () => {
  return {
    mapAddCognitoUserData: jest.fn().mockReturnValue({
      cognitoUid: 'de6c2fdf-3800-4b0c-b569-e5a4a6458625',
      status: 'EXTERNAL_PROVIDER',
      firstName: 'Madhav',
      lastName: 'Singh',
      primaryEmail: 'madhav.singh@infobeans.com',
    }),
    mockAddCognitoUserResponse: jest.fn().mockReturnValue({
      id: 1,
      cognito_uid: 'de6c2fdf-3800-4b0c-b569-e5a4a6458626',
      status: 1,
      referral_code: 'cognito_ga6qki',
      first_name: 'Madhav',
      last_name: 'Singh',
      primary_email: 'madhav.singh@infobeans.com',
      role_id: 1,
      updated_at: '2022-09-28T11:52:17.239Z',
      created_at: '2022-09-28T11:52:17.239Z',
    }),
    mapResponseData: jest.fn().mockReturnValue(true),
    cognitoUserDataForSubscription: jest.fn().mockReturnValue([
      {
        email: 'madhav.singh@infobeans.com',
        firstName: 'Madhav',
        lastName: 'Singh',
      },
    ]),
    mapExistingAddCognitoUserData: jest.fn().mockReturnValue(true),
  };
});

jest.mock('../../../../core/generateReferralCodeUtils', () => {
  return {
    newUserSignupReferralCode: jest.fn().mockReturnValue(),
  };
});

// Variables and file require for controller test cases ends here

// Variables and file require for Joi validation test cases starts here

const {
  addCognitoUserDataSetTwo,
  addCognitoUserDataSetThree,
  addCognitoUserRequiredstatusValidation,
  addCognitoUserEmptystatusValidation,
} = require('../../../_TestMocks_/addCognitoUserConstants');

const joiSchemas = require('../../../../api/v1/users/authentication/joiSchemas');

// Variables and file require for Joi validation test cases ends here

const validateData = (schema, body) => {
  const error = schema.validate(body);
  return error;
};
jest.setTimeout(10000);
describe('Initialize unit-test-cases for addCognitoUser', () => {
  test('through an error when status field is not provided', () => {
    const result = validateData(
      joiSchemas.AddCognitoUserSchema,
      addCognitoUserDataSetTwo
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(addCognitoUserRequiredstatusValidation).toContain(
      joiValidationResult
    );
  });
  test('through an error when status is empty', () => {
    const result = validateData(
      joiSchemas.AddCognitoUserSchema,
      addCognitoUserDataSetThree
    );
    const joiValidationResult = result.error.details[0].message.replace(
      /"/g,
      ''
    );
    expect(addCognitoUserEmptystatusValidation).toContain(joiValidationResult);
  });
});

// Test cases to add cognito user controller starts here

const addCognitoUserUseCase = new AddCognitoUserUseCase(
  mockAddCognitoUseRequest,
  'success',
  cognito,
  users
);

test('Should call static method of add cognito user', () => {
  const result = AddCognitoUserUseCase.create(
    mockAddCognitoUseRequest,
    'success',
    cognito,
    users
  );
  expect(result.request).toEqual(mockAddCognitoUseRequest);
});

test('Successfully add cognito user into db', async () => {
  cognito.verifyEmail = jest.fn(() => {
    return true;
  });
  users.findOne = jest.fn(() => {
    return true;
  });
  jest
    .spyOn(AddCognitoUserUseCase.prototype, 'validate')
    .mockReturnValueOnce(true);
  jest
    .spyOn(AddCognitoUserUseCase.prototype, 'findOrCreateCognitoUser')
    .mockReturnValueOnce(mockAddCognitoUserSuccessResponse);
  jest
    .spyOn(AddCognitoUserUseCase.prototype, 'getUserDetails')
    .mockReturnValueOnce(mockAddCognitoUserSuccessResponse);
  jest
    .spyOn(AddCognitoUserUseCase.prototype, 'getAllUsers')
    .mockReturnValueOnce(mockAddCognitoUserSuccessResponse);
  jest
    .spyOn(AddCognitoUserUseCase.prototype, 'updateUserData')
    .mockReturnValueOnce(mockAddCognitoUserSuccessResponse);

  try {
    const result = await addCognitoUserUseCase.execute();
    expect(result.msgCode).toEqual('ADDED_TO_DB');
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Attempt limit exceeded, please try after some time.'
    );
  }
});

test('case for findOrCreateCognitoUser function', async () => {
  users.findOrCreate = jest.fn(() => {
    return mockAddCognitoUserResponse;
  });
  const result = await addCognitoUserUseCase.findOrCreateCognitoUser();
  expect(result.id).toEqual(mockAddCognitoUserResponse.id);
});

test('case for getUserDetails function', async () => {
  users.increment = jest.fn(() => {
    return true;
  });
  users.findOne = jest.fn(() => {
    return mockAddCognitoUserResponse;
  });
  const result = await addCognitoUserUseCase.getUserDetails();
  expect(result.id).toEqual(mockAddCognitoUserResponse.id);
});

test('findOrCreateCognitoUser function should throw exception', async () => {
  users.findOrCreate = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in findOrCreateCognitoUser function')
    );
  try {
    await addCognitoUserUseCase.findOrCreateCognitoUser();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred in findOrCreateCognitoUser function'
    );
  }
});

test('getUserDetails function should throw exception', async () => {
  users.findOne = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in getUserDetails function')
    );
  users.increment = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in getUserDetails function')
    );
  try {
    await addCognitoUserUseCase.getUserDetails();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in getUserDetails function');
  }
});

test('verifyEmail function should throw exception', async () => {
  cognito.verifyEmail = jest
    .fn()
    .mockRejectedValueOnce(new Error('Error occurred in verifyEmail function'));
  try {
    await addCognitoUserUseCase.verifyEmail(
      mockAddCognitoUseRequest.identities
    );
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in verifyEmail function');
  }
});

test('getUserAndCacheIt function should throw exception', async () => {
  users.findOne = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in getUserAndCacheIt function')
    );
  try {
    await addCognitoUserUseCase.getUserAndCacheIt();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in getUserAndCacheIt function');
  }
});

test('case for getAllUsers function', async () => {
  users.findAll = jest.fn(() => {
    return mockAddCognitoUserResponse;
  });
  const result = await addCognitoUserUseCase.getAllUsers();
  expect(result.id).toEqual(mockAddCognitoUserResponse.id);
});

test('getAllUsers function should throw exception', async () => {
  users.findAll = jest
    .fn()
    .mockRejectedValueOnce(new Error('Error occurred in getAllUsers function'));
  try {
    await addCognitoUserUseCase.getAllUsers();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in getAllUsers function');
  }
});

test('case for updateUserData function', async () => {
  users.update = jest.fn(() => {
    return true;
  });
  const result = await addCognitoUserUseCase.updateUserData();
  expect(result.id).toEqual(mockAddCognitoUserResponse.id);
});

test('updateUserData function should throw exception', async () => {
  users.update = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in updateUserData function')
    );
  try {
    await addCognitoUserUseCase.updateUserData();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in updateUserData function');
  }
});

test('case for updateUserDataForAppleUser function', async () => {
  users.update = jest.fn(() => {
    return true;
  });
  const result = await addCognitoUserUseCase.updateUserDataForAppleUser();
  expect(result.id).toEqual(mockAddCognitoUserResponse.id);
});

test('updateUserDataForAppleUser function should throw exception', async () => {
  users.update = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in updateUserDataForAppleUser function')
    );
  try {
    await addCognitoUserUseCase.updateUserDataForAppleUser();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred in updateUserDataForAppleUser function'
    );
  }
});

test('checkUserExist function should throw exception', async () => {
  users.findOne = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in checkUserExist function')
    );
  try {
    await addCognitoUserUseCase.checkUserExist();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in checkUserExist function');
  }
});

// test('Should throw exception while adding cognito user', async () => {
//   jest
//     .spyOn(AddCognitoUserUseCase.prototype, 'findOrCreateCognitoUser')
//     .mockRejectedValue(new Error(ADD_COGNITO_USER_ERROR_MSG));
//   jest
//     .spyOn(AddCognitoUserUseCase.prototype, 'validate')
//     .mockReturnValueOnce(true);

//   try {
//     await addCognitoUserUseCase.execute();
//   } catch (e) {
//     // eslint-disable-next-line jest/no-conditional-expect
//     expect(e.message).toEqual('Error in add cognito user use case');
//   }
// });

// Test cases to add cognito user controller ends here
