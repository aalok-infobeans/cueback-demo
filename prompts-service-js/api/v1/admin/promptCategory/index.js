const { Router } = require('express');
const AddCategoryUseCase = require('./AddCategoryUseCase');
const UpdateCategoryUseCase = require('./UpdateCategoryUseCase');
const DeleteCategoryUseCase = require('./DeleteCategoryUseCase');
const GetCategoryUseCase = require('./GetCategoryUseCase');
const joiValidation = require('../../../../middleware/joiValidation');
const joiSchemas = require('./joiSchemas');
const Authenticate = require('../../../../middleware/Authentication');

const promptsCategoryAdminRouter = Router();

promptsCategoryAdminRouter.post(
  '/',
  Authenticate,
  joiValidation(joiSchemas.PromptCategorySchema, 'body'),
  async (request, response) => {
    const useCase = AddCategoryUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

promptsCategoryAdminRouter.patch(
  '/:categoryID',
  Authenticate,
  joiValidation(joiSchemas.PromptCategorySchema, 'body'),
  async (request, response) => {
    const useCase = UpdateCategoryUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

promptsCategoryAdminRouter.delete(
  '/:categoryID',
  Authenticate,
  async (request, response) => {
    const useCase = DeleteCategoryUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

promptsCategoryAdminRouter.get(
  '/:categoryID',
  Authenticate,
  async (request, response) => {
    const useCase = GetCategoryUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

promptsCategoryAdminRouter.get('/', Authenticate, async (request, response) => {
  const useCase = GetCategoryUseCase.create(request, response);
  await useCase.executeAndHandleErrors();
});

module.exports = {
  promptsCategoryAdminRouter,
};
