const { Router } = require('express');
const RunCronUseCase = require('./RunCronUseCase');

const routerApiV1 = Router();
// routerApiV1.post('/run-cron/:cronName', async (request, response) => {
//   const useCase = RunCronUseCase.create(request, response);
//   await useCase.execute();
// });
module.exports = routerApiV1;
