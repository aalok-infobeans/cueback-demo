const { Router } = require('express');

const friendRouter = Router();
const CreateFriendsUseCase = require('./CreateFriendsUseCase');
const ApproveDeclineFriendRequest = require('./ApproveDeclineFriendRequest');
const GetFriendsListUseCase = require('./GetFriendsListUseCase');
const FriendRequestSentUseCase = require('./FriendRequestSentUseCase');
const FriendRequestReceivedUseCase = require('./FriendRequestReceivedUseCase');
const SearchFriendUseCase = require('./SearchFriendUseCase');
const joiValidation = require('../../../../middleware/joiValidation');
const Authenticate = require('../../../../middleware/Authentication');
const joiSchemas = require('./joiSchemas');

friendRouter.post(
  '/',
  joiValidation(joiSchemas.CreateFriendsSchema, 'body'),
  Authenticate,
  async (request, response) => {
    const useCase = CreateFriendsUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);
friendRouter.patch(
  '/',
  joiValidation(joiSchemas.ApproveDeclineFriendRequestSchema, 'body'),
  Authenticate,
  async (request, response) => {
    const useCase = ApproveDeclineFriendRequest.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);
friendRouter.get('/list', Authenticate, async (request, response) => {
  const useCase = GetFriendsListUseCase.create(request, response);
  await useCase.executeAndHandleErrors();
});

friendRouter.get('/search', Authenticate, async (request, response) => {
  const useCase = SearchFriendUseCase.create(request, response);
  await useCase.executeAndHandleErrors();
});

friendRouter.get('/requestsent', Authenticate, async (request, response) => {
  const useCase = FriendRequestSentUseCase.create(request, response);
  await useCase.executeAndHandleErrors();
});

friendRouter.get(
  '/requestreceived',
  Authenticate,
  async (request, response) => {
    const useCase = FriendRequestReceivedUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

// Keep this route always at last

friendRouter.get('/:userID', Authenticate, async (request, response) => {
  const useCase = GetFriendsListUseCase.create(request, response);
  await useCase.executeAndHandleErrors();
});
module.exports = { friendRouter };
