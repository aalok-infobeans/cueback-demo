const { Router } = require('express');
const AddMemoryUseCase = require('./AddMemoryUseCase');
const UpdateMemoryUseCase = require('./UpdateMemoryUseCase');
const GetMemoriesUseCase = require('./GetMemoriesUseCase');
const GetMemoriesUseCaseOptimised = require('./GetMemoriesUseCaseOptimised');
const DeleteMemoryUseCase = require('./DeleteMemoryUseCase');
const DeleteMemoryPermanentUseCase = require('./DeleteMemoryPermanentUseCase');
const GetMemoryCollaboratorsUseCase = require('./GetMemoryCollaboratorsUseCase');
const AddMemoryToCollectionUseCase = require('./AddMemoryToCollectionUseCase');
const RemoveMemoryFromCollectionUseCase = require('./RemoveMemoryFromCollectionUseCase');
const GetMemoriesCollectionsUseCase = require('./GetMemoriesCollectionsUseCase');
const GetPopularPromptUseCase = require('./GetPopularPromptUseCase');
const GetTimelineMemoriesUseCase = require('./GetTimelineMemoriesUseCase');
const GetPromptResponseMemoriesUseCase = require('./GetPromptResponseMemoriesUseCase');
const GetMemoriesListUseCase = require('./GetMemoriesListUseCase');
const GetMemoriesSharedUsersUseCase = require('./GetMemoriesSharedUsersUseCase');
const RecoverMemoryUseCase = require('./RecoverMemoryUseCase');
const UpdateCognitoUuidInTransactionTables = require('./UpdateCognitoUuidInTransactionTables');
const UnShareMemoriesUseCase = require('./UnShareMemoriesUseCase');
const GetMemoryIDByOldID = require('./GetMemoryIDByOldID');
const UserActivitySummaryUseCase = require('./UserActivitySummaryUseCase');
const GetMemoriesCountUseCase = require('./GetMemoriesCountUseCase');
const joiValidation = require('../../../middleware/joiValidation');
const joiSchemas = require('./joiSchemas');
const Authenticate = require('../../../middleware/Authentication');
const responseTimeMiddleware = require('../../../middleware/prometheus-metrics/responseTimeMiddleware');
const { tagsRouter } = require('./tags');
const { commentsRouter } = require('./comments');
const { reactionsRouter } = require('./reactions');

const memoriesRouter = Router();
memoriesRouter.use(responseTimeMiddleware);
memoriesRouter.use('/tags', tagsRouter);
memoriesRouter.use('/comments', commentsRouter);
memoriesRouter.use('/reactions', reactionsRouter);

memoriesRouter.post(
  '/',
  Authenticate,
  joiValidation(joiSchemas.MemorySchema, 'body'),
  async (request, response) => {
    const useCase = AddMemoryUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);
memoriesRouter.patch(
  '/:memoryID',
  Authenticate,
  joiValidation(joiSchemas.UpdateMemorySchema, 'body'),
  async (request, response) => {
    const useCase = UpdateMemoryUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

memoriesRouter.patch(
  '/:memoryID/collection/:collectionID',
  Authenticate,
  async (request, response) => {
    const useCase = RecoverMemoryUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

memoriesRouter.delete('/:memoryID', Authenticate, async (request, response) => {
  const useCase = DeleteMemoryUseCase.create(request, response);
  await useCase.executeAndHandleErrors();
});
memoriesRouter.delete(
  '/permanent/:memoryID',
  Authenticate,
  async (request, response) => {
    const useCase = DeleteMemoryPermanentUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);
memoriesRouter.get(
  '/:memoryID/collaborator',
  Authenticate,
  async (request, response) => {
    const useCase = GetMemoryCollaboratorsUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

// NOT IN USE
// memoriesRouter.get('/pinned', Authenticate, async (request, response) => {
//   const useCase = GetPinnedMemoriesUseCase.create(request, response);
//   await useCase.executeAndHandleErrors();
// });

memoriesRouter.get('/list', Authenticate, async (request, response) => {
  const useCase = GetMemoriesUseCase.create(request, response);
  await useCase.executeAndHandleErrors();
});

memoriesRouter.get('/timeline', Authenticate, async (request, response) => {
  const useCase = GetTimelineMemoriesUseCase.create(request, response);
  await useCase.executeAndHandleErrors();
});

memoriesRouter.get(
  '/listOptimised',
  Authenticate,
  async (request, response) => {
    const useCase = GetMemoriesUseCaseOptimised.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

memoriesRouter.get('/listmemories', Authenticate, async (request, response) => {
  const useCase = GetMemoriesListUseCase.create(request, response);
  await useCase.executeAndHandleErrors();
});

memoriesRouter.post(
  '/:memoryID/collections',
  joiValidation(joiSchemas.AddMemoryCollectionSchema, 'body'),
  Authenticate,
  async (request, response) => {
    const useCase = AddMemoryToCollectionUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

memoriesRouter.delete(
  '/:memoryID/collections',
  joiValidation(joiSchemas.RemoveMemoryCollectionSchema, 'body'),
  Authenticate,
  async (request, response) => {
    const useCase = RemoveMemoryFromCollectionUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);
memoriesRouter.get(
  '/:memoryID/collections',
  Authenticate,
  async (request, response) => {
    const useCase = GetMemoriesCollectionsUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);
memoriesRouter.get(
  '/popularprompt',
  Authenticate,
  async (request, response) => {
    const useCase = GetPopularPromptUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

memoriesRouter.put('/update-cognitoid', async (request, response) => {
  const useCase = UpdateCognitoUuidInTransactionTables.create(
    request,
    response
  );
  await useCase.executeAndHandleErrors();
});

memoriesRouter.get('/:memoryID', Authenticate, async (request, response) => {
  const useCase = GetMemoriesUseCase.create(request, response);
  await useCase.executeAndHandleErrors();
});

memoriesRouter.get(
  '/prompt/:promptID/memories',
  joiValidation(joiSchemas.PublicPromptResponsesSchema, 'body'),
  async (request, response) => {
    const useCase = GetPromptResponseMemoriesUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

// get the list of users who have access to the memory
memoriesRouter.get(
  '/:memoryID/sharedUsers',
  Authenticate,
  async (request, response) => {
    const useCase = GetMemoriesSharedUsersUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

// Un Share memory from the user if it unfreind.
memoriesRouter.patch(
  '/unshare/:userID',
  Authenticate,
  async (request, response) => {
    const useCase = UnShareMemoriesUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

// get new memory ID by Old Memory ID
memoriesRouter.get(
  '/memory/:oldMemoryID',

  async (request, response) => {
    const useCase = GetMemoryIDByOldID.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

memoriesRouter.get(
  '/activity/summary',
  Authenticate,
  async (request, response) => {
    const useCase = UserActivitySummaryUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

memoriesRouter.post('/count', Authenticate, async (request, response) => {
  const useCase = GetMemoriesCountUseCase.create(request, response);
  await useCase.executeAndHandleErrors();
});

module.exports = {
  memoriesRouter,
};
