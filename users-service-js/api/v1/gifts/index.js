const { Router } = require('express');
const AddGiftUseCase = require('./AddGiftUseCase');
const GetGiftUseCase = require('./GetGiftUseCase');
const UpdateGiftUseCase = require('./UpdateGiftUseCase');
const AuthenticateGiftUserUseCase = require('./AuthenticateGiftUserUseCase');
const SendEmailBookPurchaseUseCase = require('./SendEmailBookPurchaseUseCase');

const Authenticate = require('../../../middleware/Authentication');
const AuthenticateGiftFlow = require('../../../middleware/AuthenticationGiftFlow');

const giftRouter = Router();

// Use raw body parsing for Stripe's signature verification
giftRouter.post('/', async (request, response) => {
  const useCase = AddGiftUseCase.create(request, response);
  await useCase.executeAndHandleErrors();
});

giftRouter.get('/:giftId', AuthenticateGiftFlow, async (request, response) => {
  const useCase = GetGiftUseCase.create(request, response);
  await useCase.executeAndHandleErrors();
});

giftRouter.patch(
  '/:giftId',
  AuthenticateGiftFlow,
  async (request, response) => {
    const useCase = UpdateGiftUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);
giftRouter.patch(
  '/authenticate/:giftId',
  Authenticate,
  async (request, response) => {
    const useCase = AuthenticateGiftUserUseCase.create(request, response);
    await useCase.executeAndHandleErrors();
  }
);

giftRouter.post('/send/:giftId', Authenticate, async (request, response) => {
  const useCase = SendEmailBookPurchaseUseCase.create(request, response);
  await useCase.executeAndHandleErrors();
});
module.exports = {
  giftRouter,
};
