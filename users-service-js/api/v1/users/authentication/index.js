const { Router } = require('express');

const authRouter = Router();
const SignInUseCase = require('./SignInUseCase');
const SignUpUseCase = require('./SignUpUseCase');
const SignUpUserToCognito = require('./SignUpUserToCognito');
const ConfirmSignUpUseCase = require('./ConfirmSignUpUseCase');
const ResendConfirmCodeUseCase = require('./ResendConfirmCodeUseCase');
const ForgotPasswordUseCase = require('./ForgotPasswordUseCase');
const ChangePasswordUseCase = require('./ChangePasswordUseCase');
const ConfirmPasswordUseCase = require('./ConfirmPasswordUseCase');
const AddCognitoUserUseCase = require('./AddCognitoUserUseCase');
const ResendActivationEmailUseCase = require('./ResendActivationEmailUseCase');
const VerifyLinkUseCase = require('./VerifyLinkUseCase');
const GetIdentityProviderByEmailUseCase = require('./GetIdentityProviderByEmailUseCase');
const GetUsersUseCase = require('../GetUsersUseCase');
const ChangePrimaryEmailUseCase = require('./ChangePrimaryEmailUseCase');
const ConfirmChangePrimaryEmailUseCase = require('./ConfirmChangePrimaryEmailUseCase');
const MigratedUserChangePassword = require('./MigratedUserChangePassword');
const SignUpWithDefaultPassword = require('./SignUpWithDefaultPassword');
const GetUserDetailsByEmailId = require('./GetUserDetailsByEmailId');
const UpdateCollectionSharedStatus = require('./UpdateCollectionSharedStatus');
const joiValidation = require('../../../../middleware/joiValidation');
const Authenticate = require('../../../../middleware/Authentication');
const joiSchemas = require('./joiSchemas');

authRouter.get('/check-provider', async (request, response) => {
  const useCase = GetIdentityProviderByEmailUseCase.create(request, response);
  await useCase.executeAndHandleErrors();
});

authRouter.get(
  '/user-detail-by-email/:userEmail',
  async (request, response) => {
    const useCase = GetUserDetailsByEmailId.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

authRouter.post(
  '/register',
  joiValidation(joiSchemas.SignUpUserSchema, 'body'),
  async (request, response) => {
    const useCase = SignUpUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

authRouter.post(
  '/addusertocognito',
  joiValidation(joiSchemas.SignUpUserToCognitoSchema, 'body'),
  async (request, response) => {
    const useCase = SignUpUserToCognito.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

authRouter.post(
  '/signup-with-default-password',
  joiValidation(joiSchemas.SignUpUserWithDefaultPasswordSchema, 'body'),
  async (request, response) => {
    const useCase = SignUpWithDefaultPassword.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

authRouter.post(
  '/confirm',
  joiValidation(joiSchemas.ConfirmSignUpSchema, 'body'),
  async (request, response) => {
    const useCase = ConfirmSignUpUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);
authRouter.post(
  '/authenticate',
  joiValidation(joiSchemas.SignInUserSchema, 'body'),
  async (request, response) => {
    const useCase = SignInUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);
authRouter.post(
  '/resend-code',
  joiValidation(joiSchemas.ResendConfirmCodeSchema, 'body'),
  async (request, response) => {
    const useCase = ResendConfirmCodeUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);
authRouter.post(
  '/forgot-password',
  joiValidation(joiSchemas.ForgotPasswordSchema, 'body'),
  async (request, response) => {
    const useCase = ForgotPasswordUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);
authRouter.put(
  '/change-password',
  Authenticate,
  joiValidation(joiSchemas.ChangePasswordSchema, 'body'),
  async (request, response) => {
    const useCase = ChangePasswordUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);
authRouter.put(
  '/confirm-password',
  joiValidation(joiSchemas.ConfirmPasswordSchema, 'body'),
  async (request, response) => {
    const useCase = ConfirmPasswordUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);
authRouter.post(
  '/add-cognito-user',
  Authenticate,
  joiValidation(joiSchemas.AddCognitoUserSchema, 'body'),
  async (request, response) => {
    const useCase = AddCognitoUserUseCase.create(request, response);
    await useCase.executeAndHandleErrors(false, true, true);
  }
);
authRouter.post(
  '/resend-email',
  joiValidation(joiSchemas.ResendConfirmEmailSchema, 'body'),
  async (request, response) => {
    const useCase = ResendActivationEmailUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

authRouter.post(
  '/verify-link',
  joiValidation(joiSchemas.VerifyLinkSchema, 'body'),
  async (request, response) => {
    const useCase = VerifyLinkUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

authRouter.get('/:userID', Authenticate, async (request, response) => {
  const useCase = GetUsersUseCase.create(request, response);
  await useCase.executeAndHandleErrors();
});

authRouter.post(
  '/email-change-request',
  Authenticate,
  joiValidation(joiSchemas.ChangePrimaryEmailUseCaseSchema, 'body'),
  async (request, response) => {
    const useCase = ChangePrimaryEmailUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

authRouter.patch(
  '/confirm-email-change-request',
  Authenticate,
  joiValidation(joiSchemas.ConfirmChangePrimaryEmailUseCaseSchema, 'body'),
  async (request, response) => {
    const useCase = ConfirmChangePrimaryEmailUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);
authRouter.patch(
  '/update_collection_details',
  joiValidation(joiSchemas.UpdateUserCollectionFieldValueSchema, 'body'),
  async (request, response) => {
    const useCase = UpdateCollectionSharedStatus.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);
authRouter.put(
  '/initiate-change-password',
  joiValidation(joiSchemas.MigratedUserChangePasswordSchema, 'body'),
  async (request, response) => {
    const useCase = MigratedUserChangePassword.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

module.exports = { authRouter };
