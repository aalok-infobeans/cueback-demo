const { Router } = require('express');
const { usersRouter } = require('./users');
const GetVersionUseCase = require('./GetVersionUseCase');

const routerApiV1 = Router();
routerApiV1.use('/users', usersRouter);
const { giftRouter } = require('./gifts');
const { linearRouter } = require('./linear');

routerApiV1.get('/api-version', async (request, response) => {
  const useCase = GetVersionUseCase.create(request, response);
  await useCase.execute();
});
routerApiV1.use('/gift', giftRouter);
routerApiV1.use('/linear', linearRouter);

module.exports = routerApiV1;
