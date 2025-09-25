const { Router } = require('express');
const AddPromptUseCase = require('./AddPromptUseCase');
const UpdatePromptUseCase = require('./UpdatePromptUseCase');
const DeletePromptUseCase = require('./DeletePromptUseCase');
const GetPromptUseCase = require('./GetPromptUseCase');
const AddSubpromptUseCase = require('./AddSubpromptUseCase');

const joiValidation = require('../../../../middleware/joiValidation');
const joiSchemas = require('./joiSchemas');
const Authenticate = require('../../../../middleware/Authentication');

const promptsAdminRouter = Router();
promptsAdminRouter.post(
  `/`,
  Authenticate,
  joiValidation(joiSchemas.PromptSchema, 'body'),
  async (request, response) => {
    const useCase = AddPromptUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

promptsAdminRouter.post(
  `/subprompt`,
  Authenticate,
  async (request, response) => {
    const useCase = AddSubpromptUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

promptsAdminRouter.patch(
  `/:promptID`,
  Authenticate,
  joiValidation(joiSchemas.PromptSchema, 'body'),
  async (request, response) => {
    const useCase = UpdatePromptUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

promptsAdminRouter.delete(
  `/:promptID`,
  Authenticate,
  async (request, response) => {
    const useCase = DeletePromptUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

promptsAdminRouter.get(`/`, Authenticate, async (request, response) => {
  const useCase = GetPromptUseCase.create(request, response);
  await useCase.executeAndHandleErrors();
});

promptsAdminRouter.get(`/list`, Authenticate, async (request, response) => {
  const useCase = GetPromptUseCase.create(request, response);
  await useCase.executeAndHandleErrors();
});

promptsAdminRouter.get(
  `/:promptID`,
  Authenticate,
  async (request, response) => {
    const useCase = GetPromptUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

module.exports = {
  promptsAdminRouter,
};
