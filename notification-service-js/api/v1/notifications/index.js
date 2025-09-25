const { Router } = require('express');
const Authenticate = require('../../../middleware/Authentication');
const AddNotificationUseCase = require('./AddNotificationUseCase');
const GetNotificationsUseCase = require('./GetNotificationsUseCase');
const UpdateNotificationUseCase = require('./UpdateNotificationUseCase');
const MarkAllReadNotificationUseCase = require('./MarkAllReadNotificationUseCase');
const GetUnreadNotificationCount = require('./GetUnreadNotificationCount');
const GetNotificationCount = require('./GetNotificationCount');
const joiValidation = require('../../../middleware/joiValidation');
const joiSchemas = require('./joiSchemas');
const DeleteNotificationUseCase = require('./DeleteNotificationUseCase');
const GetFilteredNotificationsUseCase = require('./GetFilteredNotificationsUseCase');

const notificationsRouter = Router();

notificationsRouter.post(
  '/',
  Authenticate,
  joiValidation(joiSchemas.PostNotificationSchema, 'body'),
  async (request, response) => {
    const useCase = AddNotificationUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

notificationsRouter.get('/list/', Authenticate, async (request, response) => {
  const useCase = GetNotificationsUseCase.create(request, response);
  await useCase.executeAndHandleErrors();
});

notificationsRouter.patch(
  '/markallread',
  Authenticate,
  async (request, response) => {
    const useCase = MarkAllReadNotificationUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

notificationsRouter.patch(
  '/:notificationID',
  Authenticate,
  joiValidation(joiSchemas.PatchNotificationSchema, 'body'),
  async (request, response) => {
    const useCase = UpdateNotificationUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

notificationsRouter.get(
  '/list/:userId',
  Authenticate,
  async (request, response) => {
    const useCase = GetNotificationsUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

notificationsRouter.get(
  '/unread-count',
  Authenticate,
  async (request, response) => {
    const useCase = GetUnreadNotificationCount.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

notificationsRouter.get('/notification-count', async (request, response) => {
  const useCase = GetNotificationCount.create(request, response);
  await useCase.executeAndHandleErrors();
});

notificationsRouter.delete('/', Authenticate, async (request, response) => {
  const useCase = DeleteNotificationUseCase.create(request, response);
  await useCase.executeAndHandleErrors();
});

notificationsRouter.post('/all', Authenticate, async (request, response) => {
  const useCase = GetFilteredNotificationsUseCase.create(request, response);
  await useCase.executeAndHandleErrors();
});

module.exports = {
  notificationsRouter,
};
