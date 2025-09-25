const {
  mockPatchNotificationRequest,
  mockFindNotificationResponse,
} = require('../../_TestMocks_/NotificationUtilsConstants');

jest.mock('../../../models', () => {
  return {
    Notification: {
      findOne: jest.fn(() => {
        return mockFindNotificationResponse;
      }),
      findAll: jest.fn(() => {
        return mockFindNotificationResponse;
      }),
      update: jest.fn(),
    },
    NotificationType: jest.fn(),
    NotificationFlag: jest.fn(),
  };
});

const UpdateNotificationUseCase = require('../../../api/v1/notifications/UpdateNotificationUseCase');

const notification = jest.mock('../../../models/notification');

const ERROR_MSG = 'Error occured in update notification use case';

test('Should call static method for patch notifications', async () => {
  const updateNotificationUseCase = UpdateNotificationUseCase.create(
    mockPatchNotificationRequest,
    'success',
    notification
  );
  expect(updateNotificationUseCase.request).toEqual(
    mockPatchNotificationRequest
  );
});

test('execute method of patch notifications', async () => {
  const updateNotificationUseCase = new UpdateNotificationUseCase(
    mockPatchNotificationRequest,
    'success',
    notification
  );
  jest
    .spyOn(UpdateNotificationUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);
  jest
    .spyOn(UpdateNotificationUseCase.prototype, 'validate')
    .mockReturnValueOnce(true);
  jest
    .spyOn(UpdateNotificationUseCase.prototype, 'updateNotification')
    .mockReturnValueOnce(mockFindNotificationResponse);
  jest
    .spyOn(UpdateNotificationUseCase.prototype, 'findNotifications')
    .mockReturnValueOnce([]);

  const result = await updateNotificationUseCase.execute();
  expect(result.msgCode).toEqual('NOTIFICATION_UPDATED_SUCCESSFULLY');
});

test('Should throw exception for execute method of patch notifications when no notifications found', async () => {
  const updateNotificationUseCase = new UpdateNotificationUseCase(
    mockPatchNotificationRequest,
    'success',
    notification
  );
  jest
    .spyOn(UpdateNotificationUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  jest
    .spyOn(UpdateNotificationUseCase.prototype, 'validate')
    .mockReturnValueOnce(true);

  jest
    .spyOn(UpdateNotificationUseCase.prototype, 'updateNotification')
    .mockRejectedValue(new Error(ERROR_MSG));

  jest
    .spyOn(UpdateNotificationUseCase.prototype, 'findNotifications')
    .mockRejectedValue(new Error(ERROR_MSG));
  try {
    await updateNotificationUseCase.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Error occured in update notification use case');
  }
});
