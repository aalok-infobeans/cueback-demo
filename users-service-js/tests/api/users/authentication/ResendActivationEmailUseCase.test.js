jest.mock('../../../../models', () => {
  const mClient = {
    connect: jest.fn(),
    query: jest.fn(),
    end: jest.fn(),
  };
  return { Client: jest.fn(() => mClient) };
});

const emailService = jest.mock(
  '../../../../services/email/SendGridEmail',
  () => {
    return jest.fn();
  }
);
const users = jest.mock('../../../../models/user');
const cognito = jest.mock(
  '../../../../services/cognito/CognitoAuthControls',
  () => {
    return jest.fn();
  }
);
jest.mock('../../../../config/config', () => {
  return jest.fn();
});

jest.mock('../../../../core/usersUtils', () => {
  return {
    mapResendConfirmEmail: jest.fn().mockReturnValue({
      email: 'madhav.singh@infobeans.com',
    }),
    mapResendActivationEmailData: jest.fn().mockReturnValue({
      cognito_uid: 'de6c2fdf-3800-4b0c-b569-e5a4a6458627',
      status: 'CONFIRMED',
      primary_email: 'madhav.singh@infobeans.com',
    }),
  };
});

const {
  mockResendActivationEmailRequest,
  cognitoGetUserDetailsResponse,
} = require('../../../_TestMocks_/authentication/ResendActivationEmailUtilsContants');

jest.mock('../../../../config/config', () => {
  return {
    envData: {
      HASH_CUSTOM_ALLOWED_CODE: 'jkl1234567890xyz',
      HASH_CODE_LENGTH: 10,
    },
  };
});

const ResendActivationEmailUseCase = require('../../../../api/v1/users/authentication/ResendActivationEmailUseCase');

const RESEND_CONFIRM_EMAIL_ERROR_MSG = 'Error in resend confirm email use case';

const resendActivationEmailUseCase = new ResendActivationEmailUseCase(
  mockResendActivationEmailRequest,
  'success',
  cognito,
  emailService,
  users
);

test('Should call static method of resend confirmation email', () => {
  const result = ResendActivationEmailUseCase.create(
    mockResendActivationEmailRequest,
    'success',
    cognito,
    emailService,
    users
  );
  expect(result.request).toEqual(mockResendActivationEmailRequest);
});

test('Successfully resend  activation email', async () => {
  jest
    .spyOn(ResendActivationEmailUseCase.prototype, 'cognitoGetUserDetails')
    .mockReturnValueOnce(true);
  const result = await resendActivationEmailUseCase.execute();
  expect(result.msgCode).toEqual('ALREADY_CONFIRMED_USER');
});

test('case for cognitoGetUserDetails function', async () => {
  cognito.getUserDetails = jest.fn(() => {
    return cognitoGetUserDetailsResponse;
  });
  const result = await resendActivationEmailUseCase.cognitoGetUserDetails();
  expect(result.Username).toEqual(cognitoGetUserDetailsResponse.Username);
});

test('cognitoGetUserDetails function should throw error', async () => {
  cognito.getUserDetails = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in cognitoGetUserDetails')
    );
  try {
    await resendActivationEmailUseCase.cognitoGetUserDetails();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in cognitoGetUserDetails');
  }
});

test('Should throw exception while re-sending email', async () => {
  jest
    .spyOn(ResendActivationEmailUseCase.prototype, 'cognitoGetUserDetails')
    .mockRejectedValue(new Error(RESEND_CONFIRM_EMAIL_ERROR_MSG));

  try {
    await resendActivationEmailUseCase.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error in resend confirm email use case');
  }
});
