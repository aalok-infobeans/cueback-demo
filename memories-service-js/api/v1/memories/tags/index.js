const { Router } = require('express');

const tagsRouter = Router();
// const GetTagsUseCase = require('./GetTagsUseCase');

// tagsRouter.post('/', async (request, response) => {
//   const useCase = GetTagsUseCase.create(request, response);
//   await useCase.executeAndHandleErrors();
// });

module.exports = { tagsRouter };
