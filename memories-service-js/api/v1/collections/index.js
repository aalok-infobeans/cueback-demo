const { Router } = require('express');
const AddCollectionUseCase = require('./AddCollectionUseCase');
const GetCollectionUseCase = require('./GetCollectionUseCase');
const UpdateCollectionMemoryUseCase = require('./UpdateCollectionMemoryUseCase');
const GetCollectionMemoriesUseCase = require('./GetCollectionMemoriesUseCase');
const DeleteCollectionUseCase = require('./DeleteCollectionUseCase');
const GetCollectionWithMemoryDetails = require('./GetCollectionWithMemoryDetails');
const GetUserCollectionList = require('./GetUserCollectionList');
const RecoverSoftDeletedCollection = require('./RecoverSoftDeletedCollection');
const GetUserSharedCollectionList = require('./GetUserSharedCollectionList');
const joiValidation = require('../../../middleware/joiValidation');
const joiSchemas = require('./joiSchemas');
const Authenticate = require('../../../middleware/Authentication');

const collectionsRouter = Router();

collectionsRouter.post(
  '/',
  Authenticate,
  joiValidation(joiSchemas.CollectionSchema, 'body'),
  async (request, response) => {
    const useCase = AddCollectionUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);
collectionsRouter.get('/', Authenticate, async (request, response) => {
  const useCase = GetCollectionUseCase.create(request, response);
  await useCase.executeAndHandleErrors();
});

collectionsRouter.get('/list', Authenticate, async (request, response) => {
  const useCase = GetUserCollectionList.create(request, response);
  await useCase.executeAndHandleErrors();
});

collectionsRouter.get('/shared', Authenticate, async (request, response) => {
  const useCase = GetUserSharedCollectionList.create(request, response);
  await useCase.executeAndHandleErrors();
});

collectionsRouter.get(
  '/collectionswithmemorycount',
  Authenticate,
  async (request, response) => {
    const useCase = GetCollectionWithMemoryDetails.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

collectionsRouter.patch(
  '/:collectionID',
  Authenticate,
  joiValidation(joiSchemas.UpdateCollectionSchema, 'body'),
  async (request, response) => {
    const useCase = UpdateCollectionMemoryUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

collectionsRouter.get('/memories', Authenticate, async (request, response) => {
  const useCase = GetCollectionMemoriesUseCase.create(request, response);
  await useCase.executeAndHandleErrors();
});

collectionsRouter.delete(
  '/:collectionID',
  Authenticate,
  async (request, response) => {
    const useCase = DeleteCollectionUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);
collectionsRouter.get(
  '/:collectionID',
  Authenticate,
  async (request, response) => {
    const useCase = GetCollectionUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);
collectionsRouter.patch(
  '/recovercollection/:collectionID',
  Authenticate,
  async (request, response) => {
    const useCase = RecoverSoftDeletedCollection.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

module.exports = {
  collectionsRouter,
};
