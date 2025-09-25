jest.mock('../../../models', () => {
  const mClient = {
    connect: jest.fn(),
    query: jest.fn(),
    end: jest.fn(),
  };
  return { Client: jest.fn(() => mClient) };
});

jest.mock('../../../query/rawQuery', () => {
  return {
    updateInviteBgImageInDb: jest.fn().mockReturnValue(true),
  };
});

const ResetInviteBackgroundImageUseCase = require('../../../api/v1/users/ResetInviteBackgroundImageUseCase');

const UPDATE_USER_INVITE_BG_ERROR_MSG =
  'Error occurred in ResetInviteBackgroundImageUseCase ::';
const users = jest.mock('../../../models/user');
const {
  mockResetInviteBackgroundImageRequest,
} = require('../../_TestMocks_/users/UserUtilsConstants');

const resetInviteBackgroundImageUseCase = new ResetInviteBackgroundImageUseCase(
  mockResetInviteBackgroundImageRequest,
  'success',
  users
);

test('Should call static method reset invite background image', async () => {
  const result = ResetInviteBackgroundImageUseCase.create(
    mockResetInviteBackgroundImageRequest,
    'success',
    users
  );
  expect(result.request).toEqual(mockResetInviteBackgroundImageRequest);
});

test('Tests case for findUser function reset invite background image', async () => {
  users.findOne = jest.fn(() => {
    return true;
  });
  const result = await resetInviteBackgroundImageUseCase.findUser();
  expect(result).toEqual(true);
});

test('findUser function should throw exception reset invite background image', async () => {
  users.findOne = jest
    .fn()
    .mockRejectedValueOnce(new Error('Error occurred in findUser function'));
  try {
    await resetInviteBackgroundImageUseCase.findUser();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in findUser function');
  }
});

test('Should throw exception if error occured while reset invite background image', async () => {
  jest
    .spyOn(ResetInviteBackgroundImageUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(ResetInviteBackgroundImageUseCase.prototype, 'findUser')
    .mockRejectedValue(new Error(UPDATE_USER_INVITE_BG_ERROR_MSG));
  try {
    await resetInviteBackgroundImageUseCase.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred in ResetInviteBackgroundImageUseCase ::'
    );
  }
});
