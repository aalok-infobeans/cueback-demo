const { Router } = require('express');
const { promptsRouter } = require('./prompts');
const { promptsAdminRouter } = require('./admin/prompts');
const { promptsCategoryAdminRouter } = require('./admin/promptCategory');
const { promptsCategoryRouter } = require('./promptCategory');

const routerApiV1 = Router();
routerApiV1.use('/prompts', promptsRouter);
routerApiV1.use('/promptcategory', promptsCategoryRouter);
routerApiV1.use('/admin/prompts', promptsAdminRouter);
routerApiV1.use('/admin/promptcategory', promptsCategoryAdminRouter);
module.exports = routerApiV1;
