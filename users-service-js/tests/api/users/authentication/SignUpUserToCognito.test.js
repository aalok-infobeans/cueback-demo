jest.mock('../../../../models', () => {
  const mClient = {
    connect: jest.fn(),
    query: jest.fn(),
    end: jest.fn(),
  };
  return { Client: jest.fn(() => mClient) };
});

const {
  mockSignUpUserToCognitoRequest,
} = require('../../../_TestMocks_/authentication/SignUpUtilsConstants');

const cognito = jest.mock(
  '../../../../services/cognito/CognitoAuthControls',
  () => {
    return jest.fn();
  }
);
jest.mock('../../../../config/config', () => {
  return jest.fn();
});

const users = jest.mock('../../../../models/user');

jest.mock('../../../../config/config', () => {
  return {
    envData: {
      HASH_CUSTOM_ALLOWED_CODE: 'jkl1234567890xyz',
      HASH_CODE_LENGTH: 10,
      SEND_GRID_API_KEY_TEST:
         `${process.env.SEND_GRID_API_KEY}` || 'SG.xxxxxxx.yyyyyyy',
    },
  };
});

const SignUpUserToCognito = require('../../../../api/v1/users/authentication/SignUpUserToCognito');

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
    mapResponseData: jest.fn().mockReturnValue(true),
  };
});

jest.mock('../../../../core/redisUtils', () => {
  return { setDataIntoCache: jest.fn().mockReturnValue(true) };
});

const signUpUserToCognito = new SignUpUserToCognito(
  mockSignUpUserToCognitoRequest,
  'success',
  cognito,
  users
);

test('Should call static method of sign up', () => {
  const result = SignUpUserToCognito.create(
    mockSignUpUserToCognitoRequest,
    'success',
    cognito,
    users
  );
  expect(result.request).toEqual(mockSignUpUserToCognitoRequest);
});

test('case for findNewConfirmedUser function', async () => {
  users.findOne = jest.fn(() => {
    return true;
  });
  const result = await signUpUserToCognito.findNewConfirmedUser();
  expect(result).toEqual(true);
});

test('findNewConfirmedUser function should throw exception', async () => {
  users.findOne = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in findNewConfirmedUser function')
    );
  try {
    await signUpUserToCognito.findNewConfirmedUser();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred in findNewConfirmedUser function'
    );
  }
});

test('case for checkUserExist function', async () => {
  users.findOne = jest.fn(() => {
    return true;
  });
  const result = await signUpUserToCognito.checkUserExist();
  expect(result).toEqual(true);
});

test('checkUserExist function should throw exception', async () => {
  users.findOne = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in checkUserExist function')
    );
  try {
    await signUpUserToCognito.checkUserExist();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in checkUserExist function');
  }
});

test('case for createNewUser function', async () => {
  users.create = jest.fn(() => {
    return true;
  });
  const result = await signUpUserToCognito.createNewUser();
  expect(result).toEqual(true);
});

test('createNewUser function should throw exception', async () => {
  users.create = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in createNewUser function')
    );
  try {
    await signUpUserToCognito.createNewUser();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in createNewUser function');
  }
});

test('case for getAllUsers function', async () => {
  users.findAll = jest.fn(() => {
    return true;
  });
  const result = await signUpUserToCognito.getAllUsers();
  expect(result).toEqual(true);
});

test('getAllUsers function should throw exception', async () => {
  users.findAll = jest
    .fn()
    .mockRejectedValueOnce(new Error('Error occurred in getAllUsers function'));
  try {
    await signUpUserToCognito.getAllUsers();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in getAllUsers function');
  }
});

test('case for deleteExistingUserFromDb function', async () => {
  users.destroy = jest.fn(() => {
    return true;
  });
  const result = await signUpUserToCognito.deleteExistingUserFromDb();
  expect(result).toEqual(true);
});

test('deleteExistingUserFromDb function should throw exception', async () => {
  users.destroy = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in deleteExistingUserFromDb function')
    );
  try {
    await signUpUserToCognito.deleteExistingUserFromDb();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred in deleteExistingUserFromDb function'
    );
  }
});

test('case for cognitoAddUserIntoGroup function', async () => {
  cognito.addUserIntoGroup = jest.fn(() => {
    return true;
  });
  const result = await signUpUserToCognito.cognitoAddUserIntoGroup();
  expect(result).toEqual(true);
});

test('cognitoAddUserIntoGroup function should throw exception', async () => {
  cognito.addUserIntoGroup = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in cognitoAddUserIntoGroup function')
    );
  try {
    await signUpUserToCognito.cognitoAddUserIntoGroup();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred in cognitoAddUserIntoGroup function'
    );
  }
});

test('case for cognitoGetUserDetails function', async () => {
  cognito.getUserDetails = jest.fn(() => {
    return true;
  });
  const result = await signUpUserToCognito.cognitoGetUserDetails();
  expect(result).toEqual(true);
});

test('cognitoGetUserDetails function should throw exception', async () => {
  cognito.getUserDetails = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in cognitoGetUserDetails function')
    );
  try {
    await signUpUserToCognito.cognitoGetUserDetails();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred in cognitoGetUserDetails function'
    );
  }
});

test('case for adminConfirmUserSignUp function', async () => {
  cognito.confirmUserAccountByAdmin = jest.fn(() => {
    return true;
  });
  jest
    .spyOn(SignUpUserToCognito.prototype, 'verifyEmail')
    .mockReturnValueOnce(true);
  const result = await signUpUserToCognito.adminConfirmUserSignUp();
  expect(result).toEqual(true);
});

test('adminConfirmUserSignUp function should throw exception', async () => {
  cognito.confirmUserAccountByAdmin = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in adminConfirmUserSignUp function')
    );
  jest
    .spyOn(SignUpUserToCognito.prototype, 'verifyEmail')
    .mockRejectedValue(
      new Error('Error occurred in adminConfirmUserSignUp function')
    );
  try {
    await signUpUserToCognito.adminConfirmUserSignUp();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred in adminConfirmUserSignUp function'
    );
  }
});

test('case for cognitoSignUp function', async () => {
  cognito.signUp = jest.fn(() => {
    return true;
  });
  const result = await signUpUserToCognito.cognitoSignUp();
  expect(result).toEqual(true);
});

test('cognitoSignUp function should throw exception', async () => {
  cognito.signUp = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in cognitoSignUp function')
    );
  jest
    .spyOn(SignUpUserToCognito.prototype, 'verifyEmail')
    .mockRejectedValue(new Error('Error occurred in cognitoSignUp function'));
  try {
    await signUpUserToCognito.cognitoSignUp();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in cognitoSignUp function');
  }
});

test('case for getUserAndCacheIt function', async () => {
  jest
    .spyOn(SignUpUserToCognito.prototype, 'findNewConfirmedUser')
    .mockReturnValueOnce(true);
  const result = await signUpUserToCognito.getUserAndCacheIt();
  expect(result).toEqual(true);
});

test('getUserAndCacheIt function should throw exception', async () => {
  jest
    .spyOn(SignUpUserToCognito.prototype, 'findNewConfirmedUser')
    .mockRejectedValue(
      new Error('Error occurred in getUserAndCacheIt function')
    );
  try {
    await signUpUserToCognito.getUserAndCacheIt();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in getUserAndCacheIt function');
  }
});

test('deleteExistingUserRecord function should throw exception', async () => {
  cognito.deleteUserFromCognito = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in deleteExistingUserRecord function')
    );
  jest
    .spyOn(SignUpUserToCognito.prototype, 'deleteExistingUserFromDb')
    .mockRejectedValue(
      new Error('Error occurred in deleteExistingUserRecord function')
    );
  try {
    await signUpUserToCognito.deleteExistingUserRecord();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred in deleteExistingUserRecord function'
    );
  }
});
