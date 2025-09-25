const HttpError = require('standard-http-error');

jest.mock('../../../models', () => {
  return {
    Notification: { create: jest.fn() },
    NotificationType: jest.fn(),
    NotificationFlag: jest.fn(),
  };
});

jest.mock('../../../config/config', () => {
  return { envData: { CACHE_PREFIX: 'MSM' } };
});

const AddNotificationUseCase = require('../../../api/v1/notifications/AddNotificationUseCase');
const {
  mockPostNotificationRequest,
  mockCreateNotificationResponse,
} = require('../../_TestMocks_/NotificationUtilsConstants');

jest.mock('../../../core/notificationUtils', () => {
  return {
    mapFriendRequestToDbData: jest.fn().mockReturnValue({}),
    mapPostNotificationResponseData: jest.fn().mockReturnValue({}),
  };
});

const notification = jest.mock('../../../models/notification');

test('Should call static method for post notifications', async () => {
  const addNotificationUseCase = AddNotificationUseCase.create(
    mockPostNotificationRequest,
    'success',
    notification
  );
  expect(addNotificationUseCase.request).toEqual(mockPostNotificationRequest);
});

test('execute method of post notifications', async () => {
  const addNotificationUseCase = new AddNotificationUseCase(
    mockPostNotificationRequest,
    'success',
    notification
  );

  notification.create = jest.fn(() => {
    return mockCreateNotificationResponse;
  });
  const result = await addNotificationUseCase.execute();
  expect(result.msgCode).toEqual('NOTIFICATION_CREATED_SUCCESSFULLY');
});

test('Should throw exception for execute method of post notifications', async () => {
  const addNotificationUseCase = new AddNotificationUseCase(
    mockPostNotificationRequest,
    'success',
    notification
  );

  notification.create = jest
    .fn()
    .mockRejectedValueOnce(
      new Error('Error occurred while post notifications')
    );
  try {
    await addNotificationUseCase.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occurred while post notifications');
  }
});

// test to allow internal calls only
test('Should throw error when apptype is not MicroService', async () => {
  const invalidRequest = { ...mockPostNotificationRequest };
  invalidRequest.headers.apptype = 5; // set the apptype which is not microservice
  invalidRequest.t = () => 'INVALID_APP_TYPE';
  const addNotificationUseCase = new AddNotificationUseCase(
    invalidRequest,
    'success',
    notification
  );

  try {
    await addNotificationUseCase.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e).toBeInstanceOf(HttpError);
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.statusCode).toEqual(400);
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('INVALID_APP_TYPE');
  }
});
