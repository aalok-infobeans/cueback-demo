const { Router } = require('express');

const friendCircleRouter = Router();
const AddFriendCircleUseCase = require('./AddFriendCircleUseCase');
const AddFriendIntoCircleUseCase = require('./AddFriendIntoCircleUseCase');
const UpdateFriendCircleUseCase = require('./UpdateFriendCircleUseCase');
const DeleteFriendCircleUseCase = require('./DeleteFriendCircleUseCase');
const RemoveFriendFromCircleUseCase = require('./RemoveFriendFromCircleUseCase');
const GetFriendCircleUseCase = require('./GetFriendCircleUseCase');
const GetFriendListFromFriendCircle = require('./GetFriendListFromFriendCircle');
const joiValidation = require('../../../../middleware/joiValidation');
const Authenticate = require('../../../../middleware/Authentication');
const joiSchemas = require('./joiSchemas');

friendCircleRouter.post(
  '/',
  joiValidation(joiSchemas.FriendCircleSchema, 'body'),
  Authenticate,
  async (request, response) => {
    const useCase = AddFriendCircleUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);
friendCircleRouter.patch(
  '/:circleID',
  joiValidation(joiSchemas.UpdateFriendCircleSchema, 'body'),
  Authenticate,
  async (request, response) => {
    const useCase = UpdateFriendCircleUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);
friendCircleRouter.delete(
  '/:circleID',
  Authenticate,
  async (request, response) => {
    const useCase = DeleteFriendCircleUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

friendCircleRouter.get('/', Authenticate, async (request, response) => {
  const useCase = GetFriendCircleUseCase.create(request, response);
  await useCase.executeAndHandleErrors();
});

friendCircleRouter.get(
  '/friends/:circleID',
  Authenticate,
  async (request, response) => {
    const useCase = GetFriendListFromFriendCircle.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

friendCircleRouter.post(
  '/friend-in-circle',
  joiValidation(joiSchemas.AddFriendIntoCircleSchema, 'body'),
  Authenticate,
  async (request, response) => {
    const useCase = AddFriendIntoCircleUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);
friendCircleRouter.delete(
  '/remove/friend-in-circle/',
  joiValidation(joiSchemas.AddFriendIntoCircleSchema, 'body'),
  Authenticate,
  async (request, response) => {
    const useCase = RemoveFriendFromCircleUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

module.exports = { friendCircleRouter };
