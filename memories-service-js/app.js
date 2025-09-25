require('dotenv').config();
// const createError = require('http-errors');
const express = require('express');
const cookieParser = require('cookie-parser');
const morgan = require('morgan');
const rTracer = require('cls-rtracer');
const helmet = require('helmet');
const cors = require('cors');
const path = require('path');
const fs = require('fs').promises;
const i18next = require('i18next');
const i18nextBackend = require('i18next-fs-backend');
const i18nextMiddleware = require('i18next-http-middleware');
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');
const basicAuth = require('express-basic-auth');
const rateLimit = require('express-rate-limit');
const apiVersionManger = require('express-api-version-manager');
const promClient = require('prom-client');
const { clerkMiddleware, createClerkClient } = require('@clerk/express');

const swaggerDefinition = require('./swaggerDefinition');
const morganUtils = require('./core/morganUtils');
const contextLogger = require('./core/logger');
const db = require('./models');
const Redis = require('./services/redis/RedisClient');
const { apiDocsConfig, envData } = require('./config/config');
const { executeCron } = require('./cronmain');

const { REQUEST_PAYLOAD_SIZE } = envData;
// Include Routes Versions
const routerApiV1 = require('./api/v1');
const routerApiV2 = require('./api/v2');

const logger = contextLogger.getContext('', {
  file: 'app.js',
});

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

const { API_DOCS_USER, API_DOCS_PWD } = apiDocsConfig;
const app = express();

const clerkClient = createClerkClient({
  publishableKey: envData.CLERK_PUBLISHABLE_KEY,
  secretKey: envData.CLERK_SECRET_KEY,
});

app.use(clerkMiddleware({ clerkClient }));
app.use(helmet());
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 1000, // limit each IP to 1000 requests per windowMs
  message: {
    code: 429,
    message: 'Too many requests, please try after 15 min.',
  },
});
// app.use(limiter);
// Get access of request Id
app.use(rTracer.expressMiddleware());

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

// const contentTypeValidation = (req, res, next) => {
//   const { headers } = req;
//   const contentType = headers['content-type']
//     ? headers['content-type'].split(' ')
//     : null;
//   const allowedContentType = ['application/json', 'multipart/form-data;'];
//   if (!contentType) {
//     logger.error('Content-type is missing in header');
//     res
//       .status(406)
//       .send({ message: 'Content-type is missing in header', status: 406 });
//   } else if (contentType && !allowedContentType.includes(contentType[0])) {
//     logger.error(`${contentType} content-type is not supported.`);
//     res.status(406).send({
//       message: `${contentType} content-type is not supported.`,
//       status: 406,
//     });
//   } else {
//     next();
//   }
// };

// app.use(contentTypeValidation);

// eslint-disable-next-line no-unused-vars
const jsonErrorHandler = (err, req, res, next) => {
  logger.error(`Request payload limit error :: ${err.message}`);
  res.status(413).send({ message: err.message, status: err.status });
};

app.use(express.json({ limit: REQUEST_PAYLOAD_SIZE }), jsonErrorHandler);
app.use(express.urlencoded({ limit: REQUEST_PAYLOAD_SIZE, extended: true }));

app.use(cookieParser());

// CORS Middleware
app.use(cors());
app.options('*', cors());

app.get('/download/:folderName', async (req, res) => {
  const { folderName } = req.params;
  try {
    const folderPath = path.join(__dirname, 'public', folderName);
    // eslint-disable-next-line security/detect-non-literal-fs-filename
    const fileContent = await fs.readFile(folderPath);
    res.set('Content-Type', 'application/zip');
    res.set('Content-Disposition', `attachment; filename=${folderName}`);
    res.send(fileContent);
    try {
      await fs.rm(folderPath, { recursive: true });
      logger.info('Folder deleted successfully');
    } catch (err) {
      logger.error('Error in deleting folder:', err);
    }
  } catch (error) {
    res.status(500).send('Some thing went wrong');
  }
});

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
const options = {
  swaggerDefinition,
  apis: ['**/routes.js', '**/routes.swagger.js'],
};

const swaggerUIOptions = {
  customCss: '.swagger-ui .topbar { display: none }',
};

const swaggerSpecification = swaggerJsdoc(options);

const apiDocsAuthCreds = {};
apiDocsAuthCreds[API_DOCS_USER] = API_DOCS_PWD;

// Serve swagger docs the way you like (Recommendation: swagger-tools)
app.get(
  '/api-docs.json',
  basicAuth({
    users: apiDocsAuthCreds,
    challenge: true,
  }),
  (req, res) => {
    res.setHeader('Content-Type', 'application/json');
    res.send(swaggerSpecification);
  }
);

app.use(
  '/api-docs',
  basicAuth({
    users: apiDocsAuthCreds,
    challenge: true,
  }),
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpecification, swaggerUIOptions)
);

// add /metrics endpoint. which can be scraped up using prometheus server.
app.get(`/metrics`, async (req, res) => {
  res.set(`Content-Type`, promClient.register.contentType);
  try {
    const metrics = await promClient.register.metrics();
    res.end(metrics);
  } catch (error) {
    res.status(500).send(`Error fetching metrics`);
  }
});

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

const port = 8001;
const appListenCallBack = async () => {
  try {
    logger.info(`Server started on port ${port}`);
  } catch (error) {
    logger.error(`Server started on port ${port} with error`);
    logger.error(error.stack);
  }
};

if (process.env.NODE_ENV !== 'test') {
  app.listen(port, appListenCallBack);
}

executeCron();
let connectionClosed = false;
process.on('SIGINT', () => {
  if (!Redis.client) {
    Redis.client = { quit: () => Promise.resolve(true) };
  }
  if (!connectionClosed) {
    Redis.client
      .quit()
      .then(() => {
        connectionClosed = true;
        logger.info('Redis Connection closed successfully!');
      })
      .then(db.sequelize.close())
      .then(() => {
        connectionClosed = true;
        logger.info('DB Connection closed successfully!');
        process.exit(0);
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
    Redis.client
      .quit()
      .then(() => {
        connectionClosed = true;
        logger.info('Redis Connection closed successfully!');
      })
      .then(db.sequelize.close())
      .then(() => {
        connectionClosed = true;
        logger.info('DB Connection closed successfully!');
        process.exit(0);
      });
  } else {
    process.exit(0);
  }
});
module.exports = app;
