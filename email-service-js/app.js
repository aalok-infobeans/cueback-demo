require('dotenv').config();
// const createError = require('http-errors');
const express = require('express');
const cookieParser = require('cookie-parser');
const morgan = require('morgan');
const rTracer = require('cls-rtracer');
const helmet = require('helmet');
const cors = require('cors');
const i18next = require('i18next');
const i18nextBackend = require('i18next-fs-backend');
const i18nextMiddleware = require('i18next-http-middleware');
const apiVersionManger = require('express-api-version-manager');
const morganUtils = require('./core/morganUtils');
const contextLogger = require('./core/logger');
const Redis = require('./services/redis/RedisClient');
const { envData } = require('./config/config');
const { executeCron } = require('./cronmain');

// Include Routes Versions
const routerApiV1 = require('./api/v1');
const routerApiV2 = require('./api/v2');

const logger = contextLogger.getContext('', {
  file: 'app.js',
});

const { REQUEST_PAYLOAD_SIZE } = envData;

// configuring internationalisation

i18next
  .use(i18nextBackend)
  .use(i18nextMiddleware.LanguageDetector)
  .init({
    fallbackLng: 'en',
    backend: {
      loadPath: './services/locales/{{lng}}/rescode.json',
    },
  });

const app = express();
app.use(helmet());

// Get access of request Id
app.use(rTracer.expressMiddleware());
app.use((req, res, next) => {
  res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
  next();
});
// add internationalisation middleware to app
app.use(i18nextMiddleware.handle(i18next));

app.use(morgan('dev'));
const morganLogger = contextLogger.getContext('', {
  file: 'app.js',
});
morganLogger.stream = {
  write(message, encoding) {
    logger.info(message, encoding);
  },
};

morgan.token('id', morganUtils.getReqId);
morgan.token('appType', morganUtils.getAppType);
morgan.token('platform', morganUtils.getPlatform);
morgan.token('appVersion', morganUtils.getAppVersion);

// Morgan Middleware for logging
app.use(
  morgan(
    ':appType :platform :appVersion :id :method :url {:status} :res[content-length] - :response-time ms',
    {
      stream: morganLogger.stream,
    }
  )
);

// eslint-disable-next-line no-unused-vars
const jsonErrorHandler = (err, req, res, next) => {
  res.set('Content-Type', 'application/json');
  logger.error(`Request payload limit error :: ${err.message}`);
  res.status(413).send({ message: err.message, status: err.status });
};

app.use(express.json({ limit: REQUEST_PAYLOAD_SIZE }), jsonErrorHandler);
app.use(express.urlencoded({ limit: REQUEST_PAYLOAD_SIZE, extended: true }));

app.use(cookieParser());

// CORS Middleware
app.use(cors());
app.options('*', cors());

// Index Route
app.get('/', (req, res) => {
  res.send('Invalid Endpoint');
});

// Add Routes
app.use(
  '/api/:apiVersion',
  apiVersionManger({
    apiVersionParamName: 'apiVersion',
    versions: {
      v1: {
        router: routerApiV1,
      },
      v2: {
        router: routerApiV2,
      },
    },
  })
);

app.use((req, res, next) => {
  const requestMethod = req.method;
  const checkHttpAllowedMethod = requestMethod.toUpperCase();
  const allowHttpMethods = ['GET', 'PUT', 'DELETE', 'POST', 'PATCH'];
  if (!allowHttpMethods.includes(checkHttpAllowedMethod)) {
    res.status(405).send({
      code: 405,
      message: `${checkHttpAllowedMethod} Method Not Acceptable`,
    });
  }
  next();
});

// catch 404 and forward to error handler
// app.use(function (req, res, next) {
//   next(createError(404));
// });
app.use((req, res) => {
  res.status(404).send({
    code: req.t('NOT_FOUND_ERROR'),
    message: req.t('NOT_FOUND'),
  });
});

const port = 8008;
const appListenCallBack = async () => {
  try {
    logger.info(`Server started on port ${port}`);
  } catch (error) {
    logger.error(`Server started on port ${port} with error`);
    logger.error(error.stack);
  }
};

app.listen(port, appListenCallBack);

executeCron();
let connectionClosed = false;
process.on('SIGINT', () => {
  if (!Redis.client) {
    Redis.client = { quit: () => Promise.resolve(true) };
  }
  if (!connectionClosed) {
    Redis.client.quit().then(() => {
      connectionClosed = true;
      logger.info('Redis Connection closed successfully!');
    });
  } else {
    process.exit(0);
  }
});

process.on('SIGTERM', () => {
  if (!Redis.client) {
    Redis.client = { quit: () => Promise.resolve(true) };
  }
  if (!connectionClosed) {
    Redis.client.quit().then(() => {
      connectionClosed = true;
      logger.info('Redis Connection closed successfully!');
    });
  } else {
    process.exit(0);
  }
});
module.exports = app;
