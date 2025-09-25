const { Router } = require('express');
const GetPromptUseCase = require('./GetPromptUseCase');
const GetPromptDetailUseCase = require('./GetPromptDetailUseCase');
const AddInteractionUseCase = require('./AddInteractionUseCase');
const HidePromptUseCase = require('./HidePromptUseCase');
const GetRecommendedPromptUseCase = require('./GetRecommendedPromptUseCase');
const GetOnboardingPromptsUseCase = require('./GetOnboardingPromptsUseCase');
const AddPromptMemoryMappingsUseCase = require('./AddPromptMemoryMappingsUseCase');
const joiValidation = require('../../../middleware/joiValidation');
const joiSchemas = require('./joiSchemas');

const Authenticate = require('../../../middleware/Authentication');

const promptsRouter = Router();

// returns a list of prompts, with the following filters:
// sort = recommended : recommended prompts (from recc engine) if user has enough data, else randomized prompts.
// sort = popular : most answered prompts
promptsRouter.get('/list', Authenticate, async (request, response) => {
  const useCase = GetPromptUseCase.create(request, response);
  await useCase.executeAndHandleErrors();
});

promptsRouter.get('/:promptID', Authenticate, async (request, response) => {
  const useCase = GetPromptDetailUseCase.create(request, response);
  await useCase.executeAndHandleErrors();
});

// returns a list of recommended prompts
// if user has enough data, else returns a list of randomized prompts.
// to be consumed by any client that wants 'count' number of recommended prompts.
// current consumers: cron job to send emails with recommended prompts to users.
// no authentication for now as it is supposed to be an internal endpoint
promptsRouter.get(
  '/recommended/:count',
  Authenticate,
  joiValidation(joiSchemas.ReccPromptsForUserSchema, 'body'),
  async (request, response) => {
    const useCase = GetRecommendedPromptUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

promptsRouter.post(
  '/interaction',
  Authenticate,
  joiValidation(joiSchemas.InteractionSchema, 'body'),
  async (request, response) => {
    const useCase = AddInteractionUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

promptsRouter.post(
  '/memory/mapping',
  Authenticate,
  async (request, response) => {
    const useCase = AddPromptMemoryMappingsUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

promptsRouter.get(
  '/onboarding/list',
  Authenticate,
  async (request, response) => {
    const useCase = GetOnboardingPromptsUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

promptsRouter.patch(
  '/hideprompt',
  Authenticate,
  joiValidation(joiSchemas.HidePromptSchema, 'body'),
  async (request, response) => {
    const useCase = HidePromptUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

module.exports = {
  promptsRouter,
};
