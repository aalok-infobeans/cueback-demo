const { Router } = require('express');
const PostReactionUseCase = require('./PostReactionUseCase');
const GetReactionMemoryUseCase = require('./GetReactionMemoryUseCase');
const DeleteReactionUseCase = require('./DeleteReactionUseCase');

const joiValidation = require('../../../../middleware/joiValidation');
const joiSchemas = require('./joiSchemas');
const Authenticate = require('../../../../middleware/Authentication');

const reactionsRouter = Router();

reactionsRouter.post(
  '/',
  Authenticate,
  joiValidation(joiSchemas.PostReactionSchema, 'body'),
  async (request, response) => {
    const useCase = PostReactionUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

reactionsRouter.get('/:memoryID', Authenticate, async (request, response) => {
  const useCase = GetReactionMemoryUseCase.create(request, response);
  await useCase.executeAndHandleErrors();
});

reactionsRouter.delete(
  '/:reactionID',
  Authenticate,
  async (request, response) => {
    const useCase = DeleteReactionUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

module.exports = { reactionsRouter };
