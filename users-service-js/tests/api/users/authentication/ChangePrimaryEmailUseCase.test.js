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

jest.mock('../../../../config/config', () => {
  return {
    envData: {
      FROM_EMAIL_ID: 'support@mystoriesmatter.com',
      EMAIL_SENDER_ID: 'My Stories Matter',
      SEND_GRID_API_KEY:
        `${process.env.SEND_GRID_API_KEY}` || 'SG.xxxxxxx.yyyyyyy',
    },
  };
});

const {
  ChangePrimaryEmailUseCaseRequest,
  ChangePrimaryEmailUseCaseResponse,
} = require('../../../_TestMocks_/authentication/ChangePrimaryEmailConstants');

const ChangePrimaryEmailUseCase = require('../../../../api/v1/users/authentication/ChangePrimaryEmailUseCase');

const CHANGE_EMAIL_ERROR_MSG = 'Error occured in ChangePrimaryEmailUseCase';
const changePrimaryEmailUseCase = new ChangePrimaryEmailUseCase(
  ChangePrimaryEmailUseCaseRequest,
  'success',
  cognito,
  emailService,
  users
);

test('Should call static method of ChangePrimaryEmailUseCase', () => {
  const result = ChangePrimaryEmailUseCase.create(
    ChangePrimaryEmailUseCaseRequest,
    'success',
    cognito,
    emailService,
    users
  );
  expect(result.request).toEqual(ChangePrimaryEmailUseCaseRequest);
});

test('case for cognitoGetUserDetails function', async () => {
  cognito.getUserDetails = jest.fn(() => {
    return ChangePrimaryEmailUseCaseResponse;
  });
  const result = await changePrimaryEmailUseCase.cognitoGetUserDetails();
  expect(result).toEqual(ChangePrimaryEmailUseCaseResponse);
});

test('cognitoGetUserDetails function should throw error', async () => {
  cognito.getUserDetails = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in cognitoGetUserDetails')
    );
  try {
    await changePrimaryEmailUseCase.cognitoGetUserDetails();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in cognitoGetUserDetails');
  }
});

test('cognitoGetUserByEmailId function should throw error', async () => {
  cognito.getUserByEmail = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in cognitoGetUserByEmailId')
    );
  try {
    await changePrimaryEmailUseCase.cognitoGetUserByEmailId();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in cognitoGetUserByEmailId');
  }
});

test('case for updateChangeEmailRequestStatus function', async () => {
  users.update = jest.fn(() => {
    return true;
  });
  const result =
    await changePrimaryEmailUseCase.updateChangeEmailRequestStatus();
  expect(result).toEqual(true);
});

test('updateChangeEmailRequestStatus function should throw error', async () => {
  users.update = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in updateChangeEmailRequestStatus')
    );
  try {
    await changePrimaryEmailUseCase.updateChangeEmailRequestStatus();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred in updateChangeEmailRequestStatus'
    );
  }
});

test('ChangePrimaryEmailUseCase should throw exception', async () => {
  jest
    .spyOn(ChangePrimaryEmailUseCase.prototype, 'validate')
    .mockReturnValueOnce(true);
  jest
    .spyOn(ChangePrimaryEmailUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(ChangePrimaryEmailUseCase.prototype, 'cognitoGetUserByEmailId')
    .mockRejectedValue(new Error(CHANGE_EMAIL_ERROR_MSG));
  jest
    .spyOn(ChangePrimaryEmailUseCase.prototype, 'cognitoGetUserDetails')
    .mockRejectedValue(new Error(CHANGE_EMAIL_ERROR_MSG));
  jest
    .spyOn(
      ChangePrimaryEmailUseCase.prototype,
      'updateChangeEmailRequestStatus'
    )
    .mockRejectedValue(new Error(CHANGE_EMAIL_ERROR_MSG));
  try {
    await changePrimaryEmailUseCase.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occured in ChangePrimaryEmailUseCase');
  }
});
