// Variables and file require for controller test cases starts here

jest.mock('../../../../models', () => {
  const mClient = {
    connect: jest.fn(),
    query: jest.fn(),
    end: jest.fn(),
  };
  return { Client: jest.fn(() => mClient) };
});
const users = jest.mock('../../../../models/user');
const {
  GetIdentityProviderByEmailRequest,
} = require('../../../_TestMocks_/authentication/GetIdentityProviderUtilsConstants');

const cognito = jest.mock(
  '../../../../services/cognito/CognitoAuthControls',
  () => {
    return jest.fn();
  }
);

const GetIdentityProviderByEmailUseCase = require('../../../../api/v1/users/authentication/GetIdentityProviderByEmailUseCase');

const GET_IDENTITY_PROVIDER_ERROR_MSG =
  'Error in  get identity provider use case';

const getIdentityProviderByEmailUseCase = new GetIdentityProviderByEmailUseCase(
  GetIdentityProviderByEmailRequest,
  'success',
  cognito
);

test('Should call static method of get identity provider', () => {
  const result = GetIdentityProviderByEmailUseCase.create(
    GetIdentityProviderByEmailRequest,
    'success',
    cognito
  );
  expect(result.request).toEqual(GetIdentityProviderByEmailRequest);
});

test('GetIdentityProviderByEmailUseCase', async () => {
  jest
    .spyOn(GetIdentityProviderByEmailUseCase.prototype, 'validate')
    .mockReturnValueOnce(true);
  jest
    .spyOn(GetIdentityProviderByEmailUseCase.prototype, 'findUser')
    .mockReturnValueOnce(true);
  const result = await getIdentityProviderByEmailUseCase.execute();
  expect(result.msgCode).toEqual('DATA_SUCCESS');
});

test('case for findUser function', async () => {
  users.findOne = jest.fn(() => {
    return true;
  });
  const result = await getIdentityProviderByEmailUseCase.findUser();
  expect(result).toEqual(true);
});

test('findUser function should throw error', async () => {
  users.findOne = jest
    .fn()
    .mockRejectedValueOnce(new Error('Error occurred in findUser'));
  try {
    await getIdentityProviderByEmailUseCase.findUser();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in findUser');
  }
});

test('GetIdentityProviderByEmailUseCase should throw exception', async () => {
  jest
    .spyOn(GetIdentityProviderByEmailUseCase.prototype, 'validate')
    .mockReturnValueOnce(true);
  jest
    .spyOn(GetIdentityProviderByEmailUseCase.prototype, 'findUser')
    .mockRejectedValue(new Error(GET_IDENTITY_PROVIDER_ERROR_MSG));
  try {
    await getIdentityProviderByEmailUseCase.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error in  get identity provider use case');
  }
});
