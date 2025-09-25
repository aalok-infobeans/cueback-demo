jest.mock('../../../../models', () => {
  const mClient = {
    connect: jest.fn(),
    query: jest.fn(),
    end: jest.fn(),
  };
  return { Client: jest.fn(() => mClient) };
});

const {
  mockAdminConfirmSignupRequest,
  mockAdminConfirmSignupResponse,
  mockAdminConfirmSignupResponseOne,
  mockAdminConfirmSignupResponseTwo,
  mockAdminConfirmSignupResponseThree,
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

const AdminConfirmSignUp = require('../../../../api/v1/users/admin/AdminConfirmSignUp');

jest.mock('../../../../core/usersUtils', () => {
  return {
    mapConfirmSignupData: jest.fn().mockReturnValue({
      cognito_uid: 'de6c2fdf-3800-4b0c-b569-e5a4a6458624',
      status: 'CONFIRMED',
    }),
    mapResponseData: jest.fn().mockReturnValue(true),
    createDataForSubscription: jest.fn().mockReturnValue([
      {
        email: 'madhav.singh@infobeans.com',
        firstName: 'Madhav',
        lastName: 'Singh',
      },
    ]),
  };
});

const ADMIN_CONFIRM_ERROR_MSG2 =
  'User cannot be confirmed. Current status is CONFIRMED';

const adminConfirmSignUp = new AdminConfirmSignUp(
  mockAdminConfirmSignupRequest,
  'success',
  cognito,
  users
);

test('Should call static method of admin confirm signup', () => {
  const result = AdminConfirmSignUp.create(
    mockAdminConfirmSignupRequest,
    'success',
    cognito,
    users
  );
  expect(result.request).toEqual(mockAdminConfirmSignupRequest);
});

test('Successfully confirm user account', async () => {
  users.findOne = jest.fn(() => {
    return true;
  });
  jest
    .spyOn(AdminConfirmSignUp.prototype, 'activationLinkValidation')
    .mockReturnValueOnce(true);
  jest
    .spyOn(AdminConfirmSignUp.prototype, 'adminConfirmUserSignUp')
    .mockReturnValueOnce(mockAdminConfirmSignupResponse);
  jest
    .spyOn(AdminConfirmSignUp.prototype, 'apiErrorValidation')
    .mockReturnValueOnce(true);
  jest
    .spyOn(AdminConfirmSignUp.prototype, 'cognitoGetUserDetails')
    .mockReturnValueOnce(mockAdminConfirmSignupResponseOne);
  jest
    .spyOn(AdminConfirmSignUp.prototype, 'fetchRedirectUrl')
    .mockReturnValueOnce(mockAdminConfirmSignupResponseTwo);
  jest
    .spyOn(AdminConfirmSignUp.prototype, 'updateUserStatus')
    .mockReturnValueOnce(mockAdminConfirmSignupResponseThree);
  adminConfirmSignUp.request.t = jest.fn(() => {
    return ADMIN_CONFIRM_ERROR_MSG2;
  });
  try {
    const result = await adminConfirmSignUp.execute();
    expect(result.msgCode).toEqual('CONFIRM_ACCOUNT');
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'User cannot be confirmed. Current status is CONFIRMED'
    );
  }
});

test('case for adminConfirmUserSignUp function', async () => {
  cognito.confirmUserAccountByAdmin = jest.fn(() => {
    return mockAdminConfirmSignupResponse;
  });
  cognito.verifyEmail = jest.fn(() => {
    return true;
  });
  const result = await adminConfirmSignUp.adminConfirmUserSignUp();
  expect(result).toEqual(mockAdminConfirmSignupResponse);
});

test('case for cognitoGetUserDetails function', async () => {
  cognito.getUserDetails = jest.fn(() => {
    return mockAdminConfirmSignupResponseOne;
  });
  const result = await adminConfirmSignUp.cognitoGetUserDetails();
  expect(result).toEqual(mockAdminConfirmSignupResponseOne);
});

test('case for fetchRedirectUrl function', async () => {
  users.findOne = jest.fn(() => {
    return mockAdminConfirmSignupResponseTwo;
  });
  const result = await adminConfirmSignUp.fetchRedirectUrl();
  expect(result).toEqual(mockAdminConfirmSignupResponseTwo);
});

test('case for updateUserStatus function', async () => {
  users.update = jest.fn(() => {
    return mockAdminConfirmSignupResponseThree;
  });
  const result = await adminConfirmSignUp.updateUserStatus();
  expect(result).toEqual(mockAdminConfirmSignupResponseThree);
});

test('adminConfirmUserSignUp function should throw exception', async () => {
  cognito.confirmUserAccountByAdmin = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in adminConfirmUserSignUp function')
    );
  try {
    await adminConfirmSignUp.adminConfirmUserSignUp();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred in adminConfirmUserSignUp function'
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
    await adminConfirmSignUp.cognitoGetUserDetails();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred in cognitoGetUserDetails function'
    );
  }
});

test('fetchRedirectUrl function should throw exception', async () => {
  users.findOne = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in fetchRedirectUrl function')
    );
  try {
    await adminConfirmSignUp.fetchRedirectUrl();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in fetchRedirectUrl function');
  }
});

test('updateUserStatus function should throw exception', async () => {
  users.update = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in updateUserStatus function')
    );
  try {
    await adminConfirmSignUp.updateUserStatus();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in updateUserStatus function');
  }
});

test('verifyEmail function should throw exception', async () => {
  cognito.verifyEmail = jest
    .fn()
    .mockRejectedValueOnce(new Error('Error occurred in verifyEmail function'));
  try {
    await adminConfirmSignUp.verifyEmail(
      mockAdminConfirmSignupRequest.identities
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
    await adminConfirmSignUp.getUserAndCacheIt();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in getUserAndCacheIt function');
  }
});

test('Should throw exception while confirming user account', async () => {
  cognito.verifyEmail = jest.fn(() => {
    return true;
  });
  jest
    .spyOn(AdminConfirmSignUp.prototype, 'adminConfirmUserSignUp')
    .mockRejectedValue(new Error(ADMIN_CONFIRM_ERROR_MSG2));

  jest
    .spyOn(AdminConfirmSignUp.prototype, 'cognitoGetUserDetails')
    .mockRejectedValue(new Error(ADMIN_CONFIRM_ERROR_MSG2));

  jest
    .spyOn(AdminConfirmSignUp.prototype, 'fetchRedirectUrl')
    .mockRejectedValue(new Error(ADMIN_CONFIRM_ERROR_MSG2));

  jest
    .spyOn(AdminConfirmSignUp.prototype, 'updateUserStatus')
    .mockRejectedValue(new Error(ADMIN_CONFIRM_ERROR_MSG2));
  try {
    await adminConfirmSignUp.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'User cannot be confirmed. Current status is CONFIRMED'
    );
  }
});
