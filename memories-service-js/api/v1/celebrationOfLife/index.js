const { Router } = require('express');
const GetCelebrationOfLifeMemoriesUseCase = require('./GetCelebrationOfLifeMemoriesUseCase');
const GetCelebrationOfLifeExpandedMemoryUseCase = require('./GetCelebrationOfLifeExpandedMemoryUseCase');
const AddMemoryToCelebrationOfLifeUseCase = require('./AddMemoryToCelebrationOfLifeUseCase');

const celebrationOfLifeRouter = Router();

celebrationOfLifeRouter.get('/:collectionID', async (request, response) => {
  const useCase = GetCelebrationOfLifeMemoriesUseCase.create(request, response);
  await useCase.execute();
});

celebrationOfLifeRouter.get(
  '/:collectionID/memory/:memoryID',
  async (request, response) => {
    const useCase = GetCelebrationOfLifeExpandedMemoryUseCase.create(
      request,
      response
    );
    await useCase.execute();
  }
);

celebrationOfLifeRouter.post(
  '/:collectionID/memory',
  async (request, response) => {
    const useCase = AddMemoryToCelebrationOfLifeUseCase.create(
      request,
      response
    );
    await useCase.execute();
  }
);

module.exports = { celebrationOfLifeRouter };
