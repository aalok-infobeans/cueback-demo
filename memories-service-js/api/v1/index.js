const { Router } = require('express');

const { memoriesRouter } = require('./memories');
const { collectionsRouter } = require('./collections');
const { searchRouter } = require('./search');
const { celebrationOfLifeRouter } = require('./celebrationOfLife');
const { bookRouter } = require('./book');
const { adminMemoriesRouter } = require('./admin/memories');
const { adminCollectionsRouter } = require('./admin/collections');
const { adminBookRouter } = require('./admin/book');

const routerApiV1 = Router();
routerApiV1.use('/memories', memoriesRouter);
routerApiV1.use('/collections', collectionsRouter);
routerApiV1.use('/search', searchRouter);
routerApiV1.use('/celebrationoflife', celebrationOfLifeRouter);
routerApiV1.use('/book', bookRouter);
routerApiV1.use('/admin/collections', adminCollectionsRouter);
routerApiV1.use('/admin/memories', adminMemoriesRouter);
routerApiV1.use('/admin/book', adminBookRouter);

module.exports = routerApiV1;
