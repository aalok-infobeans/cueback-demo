jest.mock('../../../../models', () => {
  const mClient = {
    connect: jest.fn(),
    query: jest.fn(),
    end: jest.fn(),
  };
  return { Client: jest.fn(() => mClient) };
});
jest.mock('../../../../config/config', () => {
  return {
    envData: {
      HASH_CUSTOM_ALLOWED_CODE: 'jkl1234567890xyz',
      HASH_CODE_LENGTH: 10,
    },
  };
});
const UpdateFriendCircleUseCase = require('../../../../api/v1/users/friendcircle/UpdateFriendCircleUseCase');

const friendcircle = jest.mock('../../../../models/friendcircle');
const {
  mockUpdateCircleRequest,
  mockUpdateCircleResponse,
} = require('../../../_TestMocks_/friendCircle/FriendCircleUtilsConstants');

jest.mock('../../../../core/friendCircleUtils', () => {
  return {
    mapUpdateFriendCircleData: jest.fn().mockReturnValue({
      circleName: 'Company',
    }),
  };
});

const updateFriendCircleUseCase = new UpdateFriendCircleUseCase(
  mockUpdateCircleRequest,
  'success, ok',
  friendcircle
);

test('Should call static method for updating circle', async () => {
  const result = UpdateFriendCircleUseCase.create(
    mockUpdateCircleRequest,
    'success',
    friendcircle
  );
  expect(result.request).toEqual(mockUpdateCircleRequest);
});

test('Successfully update friend circle into database', async () => {
  friendcircle.update = jest.fn(() => {
    return [1];
  });
  friendcircle.updateCircleData = jest.fn(() => {
    return mockUpdateCircleResponse;
  });
  jest
    .spyOn(UpdateFriendCircleUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  const result = await updateFriendCircleUseCase.execute();
  expect(result.msgCode).toEqual('FRIEND_CIRCLE_UPDATED_TO_DB');
});

test('Update circle with no record found', async () => {
  friendcircle.update = jest.fn(() => {
    return [0];
  });
  friendcircle.updateCircleData = jest.fn(() => {
    return mockUpdateCircleResponse;
  });
  jest
    .spyOn(UpdateFriendCircleUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  const result = await updateFriendCircleUseCase.execute();
  expect(result.msgCode).toEqual('RECORD_NOT_FOUND');
});

test('Should throw exception for update circle in database', async () => {
  friendcircle.update = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred while updating friendcircle details')
    );
  jest
    .spyOn(UpdateFriendCircleUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  friendcircle.updateCircleData = jest.fn(() => {
    return mockUpdateCircleResponse;
  });

  try {
    await updateFriendCircleUseCase.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual(
      'Error occurred while updating friendcircle details'
    );
  }
});
