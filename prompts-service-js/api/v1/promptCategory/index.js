const { Router } = require('express');
const GetCategoryUseCase = require('./GetCategoryUseCase');
const Authenticate = require('../../../middleware/Authentication');

const promptsCategoryRouter = Router();

promptsCategoryRouter.get(
  '/:categoryID',
  Authenticate,
  async (request, response) => {
    const useCase = GetCategoryUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

promptsCategoryRouter.get('/', Authenticate, async (request, response) => {
  const useCase = GetCategoryUseCase.create(request, response);
  await useCase.executeAndHandleErrors();
});

module.exports = {
  promptsCategoryRouter,
};
