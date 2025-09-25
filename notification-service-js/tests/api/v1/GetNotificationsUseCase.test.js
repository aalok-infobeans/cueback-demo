jest.mock('../../../models', () => {
  return {
    Notification: { findAll: jest.fn(), update: jest.fn() },
    NotificationType: jest.fn(),
    NotificationFlag: jest.fn(),
  };
});

jest.mock('../../../config/config', () => {
  return { envData: { CACHE_PREFIX: 'test' } };
});

const GetNotificationsUseCase = require('../../../api/v1/notifications/GetNotificationsUseCase');
const {
  mockGetNotificationsRequest,
  mockFindNotificationsResponse,
} = require('../../_TestMocks_/NotificationUtilsConstants');

const notification = jest.mock('../../../models/notification');

jest.mock('../../../core/serviceCallUtils', () => {
  return {
    callUserService: jest.fn().mockReturnValue({
      data: [
        {
          name: {
            first: 'Santosh2',
            last: 'Parate',
          },
          userID: 'eb3ca90a-d3b8-4fc0-9d94-0aef54faccb2',
          bio: 'Example bio',
          profilePicture: {
            upload:
              'https://msm-dev-profile-pics.s3.amazonaws.com/eb3ca90a-d3b8-4fc0-9d94-0aef54faccb2-1689192866440.jpg',
          },
          roleID: 1,
        },
      ],
    }),
  };
});

test('Should call static method for get notifications', async () => {
  const getNotificationsUseCase = GetNotificationsUseCase.create(
    mockGetNotificationsRequest,
    'success',
    notification
  );
  expect(getNotificationsUseCase.request).toEqual(mockGetNotificationsRequest);
});

test('execute method of get notifications', async () => {
  const getNotificationsUseCase = new GetNotificationsUseCase(
    mockGetNotificationsRequest,
    'success',
    notification
  );
  jest
    .spyOn(GetNotificationsUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(GetNotificationsUseCase.prototype, 'getNotificationsFromDb')
    .mockReturnValueOnce(true);

  notification.findAndCountAll = jest.fn(() => {
    return mockFindNotificationsResponse;
  });

  const result = await getNotificationsUseCase.execute();
  expect(result.msgCode).toEqual('DATA_SUCCESS');
});

test('Should throw exception for execute method of get notifications', async () => {
  const getNotificationsUseCase = new GetNotificationsUseCase(
    mockGetNotificationsRequest,
    'success',
    notification
  );

  jest
    .spyOn(GetNotificationsUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  notification.findAndCountAll = jest
    .fn()
    .mockRejectedValueOnce(new Error('Error occurred while get notifications'));
  try {
    await getNotificationsUseCase.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred while get notifications');
  }
});
