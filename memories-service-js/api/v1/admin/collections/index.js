const { Router } = require('express');
const AddCollectionUseCase = require('./AddCollectionUseCase');
const GetCollectionUseCase = require('./GetCollectionUseCase');
const UpdateCollectionUseCase = require('./UpdateCollectionUseCase');
const DeleteCollectionUseCase = require('./DeleteCollectionUseCase');
const joiValidation = require('../../../../middleware/joiValidation');
const joiSchemas = require('./joiSchemas');
const Authenticate = require('../../../../middleware/Authentication');

const adminCollectionsRouter = Router();

adminCollectionsRouter.post(
  '/',
  Authenticate,
  joiValidation(joiSchemas.CollectionSchema, 'body'),
  async (request, response) => {
    const useCase = AddCollectionUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);
adminCollectionsRouter.get('/', Authenticate, async (request, response) => {
  const useCase = GetCollectionUseCase.create(request, response);
  await useCase.executeAndHandleErrors();
});

adminCollectionsRouter.get(
  '/:collectionID',
  Authenticate,
  async (request, response) => {
    const useCase = GetCollectionUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

adminCollectionsRouter.patch(
  '/:collectionID',
  Authenticate,
  joiValidation(joiSchemas.UpdateCollectionSchema, 'body'),
  async (request, response) => {
    const useCase = UpdateCollectionUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

adminCollectionsRouter.delete(
  '/:collectionID',
  Authenticate,
  async (request, response) => {
    const useCase = DeleteCollectionUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);
module.exports = {
  adminCollectionsRouter,
};
