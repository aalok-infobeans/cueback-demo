const { Router } = require('express');
const GetPublicMemoryListUseCase = require('./GetPublicMemoryListUseCase');
const UpdatePublicMemoryStatusUseCase = require('./UpdatePublicMemoryStatusUseCase');
const MarkMemoryPinnedUseCase = require('./MarkMemoryPinnedUseCase');
const joiValidation = require('../../../../middleware/joiValidation');
const joiSchemas = require('./joiSchemas');
const Authenticate = require('../../../../middleware/Authentication');

const adminMemoriesRouter = Router();

adminMemoriesRouter.get('/list', Authenticate, async (request, response) => {
  const useCase = GetPublicMemoryListUseCase.create(request, response);
  await useCase.executeAndHandleErrors();
});

adminMemoriesRouter.patch(
  '/:memoryID',
  Authenticate,
  joiValidation(joiSchemas.UpdateMemorySchema, 'body'),
  async (request, response) => {
    const useCase = UpdatePublicMemoryStatusUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

adminMemoriesRouter.post(
  '/pin-memory',
  Authenticate,
  joiValidation(joiSchemas.PinMemorySchema, 'body'),
  async (request, response) => {
    const useCase = MarkMemoryPinnedUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

module.exports = {
  adminMemoriesRouter,
};
