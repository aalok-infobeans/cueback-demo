const { Router } = require('express');

const adminRouter = Router();
const UpdateUserStatusUseCase = require('./UpdateUserStatusUseCase');
const AdminConfirmSignUp = require('./AdminConfirmSignUp');
const joiValidation = require('../../../../middleware/joiValidation');
const joiSchemas = require('./joiSchemas');
const Authenticate = require('../../../../middleware/Authentication');
const UpdateUsersEmailSubscription = require('./UpdateUsersEmailSubscription');

adminRouter.put(
  '/update-status/:action',
  Authenticate,
  joiValidation(joiSchemas.UpdateUserStatusSchema, 'body'),
  async (request, response) => {
    const useCase = UpdateUserStatusUseCase.create(request, response);
    await useCase.executeAndHandleErrors(false, true, true);
  }
);

adminRouter.patch(
  '/confirm-user/',
  joiValidation(joiSchemas.ConfirmSignUpSchema, 'body'),
  async (request, response) => {
    const useCase = AdminConfirmSignUp.create(request, response);
    await useCase.executeAndHandleErrors(false, true, true);
  }
);

adminRouter.post(
  '/update-user-email-subscription',
  Authenticate,
  joiValidation(joiSchemas.UpdateUserEmailSubscriptionSchema, 'body'),
  async (request, response) => {
    const useCase = UpdateUsersEmailSubscription.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);
module.exports = { adminRouter };
