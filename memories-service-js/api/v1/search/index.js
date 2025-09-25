const { Router } = require('express');
const SearchUseCase = require('./SearchUseCase');
const RecentSearchUseCase = require('./RecentSearchUseCase');
const GetMemoryPreviewImageUseCase = require('./GetMemoryPreviewImageUseCase');
const Authenticate = require('../../../middleware/Authentication');

const searchRouter = Router();

searchRouter.get(
  '/collections/:collectionName',
  Authenticate,
  async (request, response) => {
    const useCase = SearchUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);
searchRouter.get('/recentsearch', Authenticate, async (request, response) => {
  const useCase = RecentSearchUseCase.create(request, response);
  await useCase.executeAndHandleErrors();
});

// get the list of memories for preview image
searchRouter.get(
  '/memorybyid/:memoryID',
  Authenticate,
  async (request, response) => {
    const useCase = GetMemoryPreviewImageUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

module.exports = {
  searchRouter,
};
