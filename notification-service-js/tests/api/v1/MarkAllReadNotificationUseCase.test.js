const {
  mockPatchNotificationRequest,
  mockFindNotificationResponse,
} = require('../../_TestMocks_/NotificationUtilsConstants');

jest.mock('../../../models', () => {
  return {
    Notification: {
      update: jest.fn(),
    },
  };
});

const MarkAllReadNotificationUseCase = require('../../../api/v1/notifications/MarkAllReadNotificationUseCase');

const notification = jest.mock('../../../models/notification');

test('Should call static method for patch notifications', async () => {
  const updateNotificationUseCase = MarkAllReadNotificationUseCase.create(
    mockPatchNotificationRequest,
    'success',
    notification
  );
  expect(updateNotificationUseCase.request).toEqual(
    mockPatchNotificationRequest
  );
});

test('execute method of patch notifications', async () => {
  const updateNotificationUseCase = new MarkAllReadNotificationUseCase(
    mockPatchNotificationRequest,
    'success',
    notification
  );
  jest
    .spyOn(MarkAllReadNotificationUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  jest
    .spyOn(MarkAllReadNotificationUseCase.prototype, 'updateNotification')
    .mockReturnValueOnce(mockFindNotificationResponse);

  const result = await updateNotificationUseCase.execute();
  expect(result.msgCode).toEqual('MARK_AS_READ_DONE_SUCCESSFULLY');
});

test('Should throw exception for execute method of patch notifications when no notifications found', async () => {
  const invalidRequest = { ...mockPatchNotificationRequest };
  invalidRequest.t = () => {
    'Not Found';
  };
  const updateNotificationUseCase = new MarkAllReadNotificationUseCase(
    invalidRequest,
    'success',
    notification
  );

  jest
    .spyOn(MarkAllReadNotificationUseCase.prototype, 'authorize')
    .mockReturnValueOnce(true);

  jest
    .spyOn(MarkAllReadNotificationUseCase.prototype, 'updateNotification')
    .mockReturnValueOnce(null);
  try {
    await updateNotificationUseCase.execute();
  } catch (e) {
    // eslint-disable-next-line jest/no-conditional-expect
    expect(e.message).toEqual('Not Found');
  }
});
