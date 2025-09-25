jest.mock('../../../models', () => {
  const mClient = {
    connect: jest.fn(),
    query: jest.fn(),
    end: jest.fn(),
  };
  return { Client: jest.fn(() => mClient) };
});

jest.mock('../../../core/usersUtils', () => {
  return {
    mapReferralInvitationUserData: jest.fn().mockReturnValue(true),
  };
});

jest.mock('../../../services/S3/s3', () => {
  return {
    replaceBgUrlsWithPresignedUrls: jest.fn().mockReturnValue(true),
    replaceProfilePicUrlsWithPresignedUrls: jest.fn().mockReturnValue(true),
  };
});

const GetReferralInviteDetailUseCase = require('../../../api/v1/users/GetReferralInviteDetailUseCase');

const GET_INVITE_DETAIL_ERROR_MSG =
  'Error occurred in GetReferralInviteDetailUseCase ::';
const users = jest.mock('../../../models/user');
const {
  getReferralInviteDetailRequest,
} = require('../../_TestMocks_/users/UserUtilsConstants');

const getReferralInviteDetail = new GetReferralInviteDetailUseCase(
  getReferralInviteDetailRequest,
  'success',
  users
);

test('Should call static method referral invite details', async () => {
  const result = GetReferralInviteDetailUseCase.create(
    getReferralInviteDetailRequest,
    'success',
    users
  );
  expect(result.request).toEqual(getReferralInviteDetailRequest);
});

test('Tests case for findUserDetails function referral invite detail', async () => {
  users.findOne = jest.fn(() => {
    return true;
  });
  const result = await getReferralInviteDetail.findUserDetails();
  expect(result).toEqual(true);
});

test('findUserDetails function should throw exception reset invite background image', async () => {
  users.findOne = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred in findUserDetails function')
    );
  try {
    await getReferralInviteDetail.findUserDetails();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred in findUserDetails function');
  }
});

test('Should throw exception if error occured while referral invite detail', async () => {
  jest
    .spyOn(GetReferralInviteDetailUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(GetReferralInviteDetailUseCase.prototype, 'findUserDetails')
    .mockRejectedValue(new Error(GET_INVITE_DETAIL_ERROR_MSG));
  try {
    await getReferralInviteDetail.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred in GetReferralInviteDetailUseCase ::'
    );
  }
});
