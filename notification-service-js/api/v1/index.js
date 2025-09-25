const { Router } = require('express');
const { notificationsRouter } = require('./notifications');

const routerApiV1 = Router();
routerApiV1.use('/notifications', notificationsRouter);

module.exports = routerApiV1;
