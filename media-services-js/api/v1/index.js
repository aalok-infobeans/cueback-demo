const { Router } = require('express');
const { mediaRouter } = require('./media');

const routerApiV1 = Router();
routerApiV1.use('/media', mediaRouter);
module.exports = routerApiV1;
