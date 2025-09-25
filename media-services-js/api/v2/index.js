const { Router } = require('express');

const routerApiV2 = Router();
routerApiV2.get('/', (req, res) => res.send('requested for v2!)'));
module.exports = routerApiV2;
