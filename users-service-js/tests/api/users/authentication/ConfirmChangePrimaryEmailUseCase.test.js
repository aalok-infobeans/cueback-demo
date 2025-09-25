jest.mock('../../../../models', () => {
  const mClient = {
    connect: jest.fn(),
    query: jest.fn(),
    end: jest.fn(),
  };
  return { Client: jest.fn(() => mClient) };
});

jest.mock('../../../../services/redis/RedisClient', () => {
  return jest.fn();
});

jest.mock('../../../../core/redisUtils', () => {
  return {
    deleteCachedData: jest.fn().mockReturnValue(true),
  };
});
jest.mock('../../../../config/config', () => {
  return { envData: { CACHE_PREFIX: 'MSM' } };
});
const users = jest.mock('../../../../models/user');
const cognito = jest.mock(
  '../../../../services/cognito/CognitoAuthControls',
  () => {
    return jest.fn();
  }
);

const {
  ConfirmChangePrimaryEmailRequest,
  ConfirmChangePrimaryEmailResponse,
} = require('../../../_TestMocks_/authentication/ConfirmChangePrimaryEmailConstants');

const ConfirmChangePrimaryEmailUseCase = require('../../../../api/v1/users/authentication/ConfirmChangePrimaryEmailUseCase');

const validateNewEmailIdUseCase = new ConfirmChangePrimaryEmailUseCase(
  ConfirmChangePrimaryEmailRequest,
  'success',
  cognito,
  users
);

test('Should call static method to validate new email', () => {
  const result = ConfirmChangePrimaryEmailUseCase.create(
    ConfirmChangePrimaryEmailRequest,
    'success',
    cognito,
    users
  );
  expect(result.request).toEqual(ConfirmChangePrimaryEmailRequest);
});

test('case for changeUserEmail function', async () => {
  cognito.changePrimaryEmail = jest.fn(() => {
    return ConfirmChangePrimaryEmailResponse;
  });
  const result = await validateNewEmailIdUseCase.changeUserEmail();
  expect(result).toEqual(ConfirmChangePrimaryEmailResponse);
});

// test('confirm change primary email use case', async () => {
//   jest
//     .spyOn(ConfirmChangePrimaryEmailUseCase.prototype, 'changeUserEmail')
//     .mockReturnValueOnce(true);
//   jest
//     .spyOn(ConfirmChangePrimaryEmailUseCase.prototype, 'apiErrorValidation')
//     .mockReturnValueOnce(true);
//   jest
//     .spyOn(ConfirmChangePrimaryEmailUseCase.prototype, 'updateUserEmailInDb')
//     .mockReturnValueOnce(true);
//   try {
//     const result = await validateNewEmailIdUseCase.execute();
//     expect(result.msgCode).toEqual('EMAIL_CHANGE');
//   } catch (e) {
//     // eslint-disable-next-line jest/no-conditional-expect
//     expect(e.message).toEqual(
//       'Error occurred in ConfirmChangePrimaryEmailUseCase '
//     );
//   }
// });

test('changeUserEmail function should throw error', async () => {
  cognito.changePrimaryEmail = jest
    .fn()
    .mockRejectedValueOnce(new Error('Error occurred in changeUserEmail'));
  try {
    await validateNewEmailIdUseCase.changeUserEmail();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in changeUserEmail');
  }
});

test('case for updateUserEmailInDb function', async () => {
  users.update = jest.fn(() => {
    return ConfirmChangePrimaryEmailResponse;
  });
  const result = await validateNewEmailIdUseCase.updateUserEmailInDb();
  expect(result).toEqual(ConfirmChangePrimaryEmailResponse);
});

test('updateUserEmailInDb function should throw error', async () => {
  users.update = jest
    .fn()
    .mockRejectedValueOnce(new Error('Error occurred in updateUserEmailInDb'));
  try {
    await validateNewEmailIdUseCase.updateUserEmailInDb();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in updateUserEmailInDb');
  }
});
