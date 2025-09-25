const { Router } = require('express');
const { ClerkExpressWithAuth } = require('@clerk/clerk-sdk-node');
const Authenticate = require('../../../middleware/Authentication');
const CookieAuthenticate = require('../../../middleware/CookieAuthentication');
const { createFileUploadMiddlware } = require('../../../middleware/FileUpload');
const GetUsersUseCase = require('./GetUsersUseCase');
const UpdateUserConfigUseCase = require('./UpdateUserConfigUseCase');
const EditUserProfileUseCase = require('./EditUserProfileUseCase');
const GetAllUsersUseCase = require('./GetAllUsersUseCase');
const UpdateLoginCountUseCase = require('./UpdateLoginCountUseCase');
const GetSequentialIdUseCase = require('./GetSequentialIdUseCase');
const GetProfilePictureUseCase = require('./GetProfilePictureUseCase');
const DeleteProfilePictureUseCase = require('./DeleteProfilePictureUseCase');
const SaveBackgroundImageUseCase = require('./SaveBackgroundImageUseCase');
const GetBackgroundImageUseCase = require('./GetBackgroundImageUseCase');
const RemoveUserFromUnsubscribeGroupUseCase = require('./RemoveUserFromUnsubscribeGroupUseCase');
const GetReferralInviteDetailUseCase = require('./GetReferralInviteDetailUseCase');
const ResetInviteBackgroundImageUseCase = require('./ResetInviteBackgroundImageUseCase');
const GetMigratedUsersCognitoUuid = require('./GetMigratedUsersCognitoUuid');
const SubscribeUserToNotifyCollaborationFeature = require('./SubscribeUserToNotifyCollaborationFeature');
const GetNavigationDetailsUseCase = require('./GetNavigationDetailsUseCase');
const UnsubscribeUser = require('./UnsubscribeUser');
const joiValidation = require('../../../middleware/joiValidation');
const { adminRouter } = require('./admin');
const { authRouter } = require('./authentication');
const { friendRouter } = require('./friends');
const { friendCircleRouter } = require('./friendcircle');
const joiSchemas = require('./joiSchemas');
const DeleteAccountUseCase = require('./DeleteAccountUseCase');

const usersRouter = Router();

usersRouter.use('/admin', adminRouter);
usersRouter.use('/authentication', authRouter);
usersRouter.use('/friends', friendRouter);
usersRouter.use('/friendcircle', friendCircleRouter);
usersRouter.get('/', Authenticate, async (request, response) => {
  const useCase = GetUsersUseCase.create(request, response);
  await useCase.executeAndHandleErrors();
});
usersRouter.get(
  '/userbyid/:userId',
  Authenticate,
  async (request, response) => {
    const useCase = GetUsersUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);
usersRouter.get(
  '/navigation-details',
  Authenticate,
  async (request, response) => {
    const useCase = GetNavigationDetailsUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);
usersRouter.patch('/config', Authenticate, async (request, response) => {
  const useCase = UpdateUserConfigUseCase.create(request, response);
  await useCase.executeAndHandleErrors();
});

const singleFileUpload = createFileUploadMiddlware('profilePictureImage');
usersRouter.patch(
  '/',
  singleFileUpload,
  joiValidation(joiSchemas.EditUserProfileSchema, 'body'),
  Authenticate,
  async (request, response) => {
    const useCase = EditUserProfileUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);
// This endpoint is created for cache cron job do not change it.
usersRouter.get('/allusers/:timeDuration', async (request, response) => {
  const useCase = GetAllUsersUseCase.create(request, response);
  await useCase.executeAndHandleErrors();
});

// this endpoint is used to store interaction score against sequential id.
// this is an internal endpoint.
usersRouter.get(
  '/sequentialId/:userId',
  Authenticate,
  async (request, response) => {
    const useCase = GetSequentialIdUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

usersRouter.patch(
  '/updatelogincount',
  Authenticate,
  async (request, response) => {
    const useCase = UpdateLoginCountUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

// this endpoint will return the profile picture image as a response.
// this will give preference to the image uploaded by the user to our system.
// if the profile image is saved through apple or google, the second precedence will be given to one of them.
usersRouter.get('/profilepicture/:imageId', async (request, response) => {
  const useCase = GetProfilePictureUseCase.create(request, response);
  await useCase.execute();
});

usersRouter.delete(
  '/profilepicture',
  Authenticate,
  async (request, response) => {
    const useCase = DeleteProfilePictureUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

const backgroundImage = createFileUploadMiddlware('inviteBackgroundImage');
usersRouter.post(
  '/savebackgroundimage',
  backgroundImage,
  joiValidation(joiSchemas.InviteBackgroundImageSchema, 'body'),
  Authenticate,
  async (request, response) => {
    const useCase = SaveBackgroundImageUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

usersRouter.patch(
  '/removeunsubscriber',
  Authenticate,
  joiValidation(joiSchemas.RemoveUserFromUnsubscribeGroupSchema, 'body'),
  async (request, response) => {
    const useCase = RemoveUserFromUnsubscribeGroupUseCase.create(
      request,
      response
    );
    await useCase.executeAndHandleErrors();
  }
);

usersRouter.get('/backgroundimage/:userId', async (request, response) => {
  const useCase = GetBackgroundImageUseCase.create(request, response);
  await useCase.execute();
});

usersRouter.get('/send-invitation/:token', async (request, response) => {
  const useCase = GetReferralInviteDetailUseCase.create(request, response);
  await useCase.executeAndHandleErrors();
});

// usersRouter.get('/migrated-user-list', async (request, response) => {
//   const useCase = GetMigratedUsersCognitoUuid.create(request, response);
//   await useCase.executeAndHandleErrors();
// });

usersRouter.patch(
  '/reset-bg-image',
  Authenticate,
  async (request, response) => {
    const useCase = ResetInviteBackgroundImageUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

usersRouter.put(
  '/add-to-collaboration-list',
  Authenticate,
  async (request, response) => {
    const useCase = SubscribeUserToNotifyCollaborationFeature.create(
      request,
      response
    );
    await useCase.executeAndHandleErrors();
  }
);

usersRouter.delete('/', Authenticate, async (request, response) => {
  const useCase = DeleteAccountUseCase.create(request, response);
  await useCase.executeAndHandleErrors();
});

usersRouter.post(
  '/unsubscribe-user',
  joiValidation(joiSchemas.UnsubscribeGroupSchema, 'body'),
  async (request, response) => {
    const useCase = UnsubscribeUser.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

module.exports = {
  usersRouter,
};
