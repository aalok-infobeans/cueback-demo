require('dotenv').config();
const Joi = require('joi');
const deasyncPromise = require('deasync-promise');
const contextLogger = require('../core/logger');
const retrieveSecretsService = require('../services/secretsManager/secretManger');

const logger = contextLogger.getContext('', { file: 'config.js' });
const { ENVIRONMENT, SERVICE_NAME } = process.env;
logger.info(`ENVIRONMENT, SERVICE_NAME >> : ${ENVIRONMENT}, ${SERVICE_NAME}`);

let envData = {};

if (ENVIRONMENT == 'development' || ENVIRONMENT == 'test') {
  logger.info(
    `${ENVIRONMENT} environment detected. Configuration variables will be fetched from environment file`
  );
  const envVarsSchema = Joi.object()
    .keys({
      ENVIRONMENT: Joi.string()
        .valid('production', 'development', 'test')
        .optional(),
      SERVICE_NAME: Joi.string()
        .optional()
        .description('Name of the microservice'),
      LOG_PATH: Joi.string()
        .optional()
        .description('Path where logs are stored'),
      ADMIN_APP_BASEURL: Joi.string()
        .optional()
        .description('Path where logs are stored'),
      ALUMNI_APP_BASEURL: Joi.string()
        .optional()
        .description('Path where logs are stored'),
      API_DOCS_USER: Joi.string()
        .optional()
        .description('Path where logs are stored'),
      API_DOCS_PWD: Joi.string()
        .optional()
        .description('Path where logs are stored'),
      DB_HOST: Joi.string().optional().description('Database hostname'),
      DB_USER: Joi.string().optional().description('Database username'),
      DB_PASSWORD: Joi.string().optional().description('Database password'),
      DB_NOTIFICATION_SERVICE_NAME: Joi.string()
        .optional()
        .description('Database name'),
      DB_NOTIFICATION_SERVICE_NAME_TEST: Joi.string()
        .optional()
        .description('Database name'),
      DB_DIALECT: Joi.string().optional().description('Database dialect'),
      POOL_MAX: Joi.string()
        .optional()
        .description('Database connection pool maximum'),
      POOL_MIN: Joi.string()
        .optional()
        .description('Database connection pool minimum'),
      POOL_AQUIRE: Joi.string()
        .optional()
        .description('Database connection pool accquire'),
      POOL_IDEL: Joi.string()
        .optional()
        .description('Database number of idle connection allowed'),
      NODE_ENV: Joi.string().optional().description('Node environment'),
      AWS_COGNITO_POOL_ID: Joi.string()
        .optional()
        .description('Cognito pool id'),
      AWS_COGNITO_CLIENT_ID: Joi.string()
        .optional()
        .description('Cognito client id'),
      AWS_COGNITO_IDENTITY_POOL_ID: Joi.string()
        .optional()
        .description('Cognito identity pool id'),
      AWS_COGNITO_TOKEN_ID: Joi.string()
        .optional()
        .description('Cognito token id'),
      AWS_COGNITO_DEFAULT_USER_GROUP: Joi.string()
        .optional()
        .description('Cognito default user group'),
      AWS_API_VERSION: Joi.string()
        .optional()
        .description('Cognito default user group'),
      AWS_COGNITO_TOKEN_EXPIRATION_TIME: Joi.string()
        .optional()
        .description('Cognito token expiration time'),
      INSTANCE_TYPE: Joi.string().optional().description('Instance type'),
      GMAP_SECRET_KEY: Joi.string()
        .optional()
        .description('Google Map service key'),
      MEMORY_SERVICE_HOSTNAME: Joi.string()
        .optional()
        .description('Memory service host name'),
      USER_SERVICE_HOSTNAME: Joi.string()
        .optional()
        .description('User service host name'),
      MEDIA_SERVICE_HOSTNAME: Joi.string()
        .optional()
        .description('Media service host name'),
      RECC_ENGINE_SERVICE_HOSTNAME: Joi.string()
        .optional()
        .description('Prompt Reccomendation Engine Service Host name'),
      AWS_SECRET_NAME: Joi.string()
        .optional()
        .description('Secret ID stored in AWS'),
      HASH_CODE_LENGTH: Joi.string().optional().description('Hash ID length'),
      HASH_CUSTOM_ALLOWED_CODE: Joi.string()
        .optional()
        .description('allowed characters to create hash code'),
      PAGE_SIZE_LIMIT: Joi.number().integer().description('Pagesize limiter'),
      RECC_ENGINE_USERNAME: Joi.string()
        .optional()
        .description('Username for recc engine call'),
      RECC_ENGINE_PASSWORD: Joi.string()
        .optional()
        .description('Password for recc engine call'),
      REQUEST_PAYLOAD_SIZE: Joi.string()
        .optional()
        .description('Request Max payload size allowed'),
      INTERNAL_CALL_USERNAME: Joi.string()
        .optional()
        .description('Username to be used for internal calls'),
      INTERNAL_CALL_PASSWORD: Joi.string()
        .optional()
        .description('Password to be used for internal calls'),
      TYPESENSE_HOST_URL: Joi.string()
        .optional()
        .description('Typesense host url'),
      TYPESENSE_PORT: Joi.string().optional().description('Typesense port'),
      TYPESENSE_PROTOCOL: Joi.string()
        .optional()
        .description('Typesense protocol'),
      ENABLE_GLOBAL_SEARCH: Joi.string()
        .optional()
        .description('Flag to enable typesense'),
      TYPESENSE_MASTER_KEY: Joi.string()
        .optional()
        .description('Typesense master key'),
      TYPESENSE_SEARCH_ONLY_KEY: Joi.string()
        .optional()
        .description('Typesense search only key'),
      TYPESENSE_CONNECTION_TIMEOUT: Joi.string()
        .optional()
        .description('Typesense connection timeout'),
      TYPESENSE_RETRY_NUMBER: Joi.string()
        .optional()
        .description('Typesense retry numbers'),
      S3_PRESIGNED_URL_TIMEOUT: Joi.string()
        .optional()
        .description(
          'Seconds for which the presigned URL will be alive, set to 1 hour'
        ),
      CLERK_PUBLISHABLE_KEY: Joi.string(),
      CLERK_SECRET_KEY: Joi.string(),
    })
    .unknown();

  const { value: envVars, error } = envVarsSchema
    .prefs({
      errors: { label: 'key' },
    })
    .validate(process.env);
  envData = envVars;
  if (error) {
    throw new Error(`Config validation error : ${error.message}`);
  }
} else {
  logger.info(
    `${ENVIRONMENT} environment detected. Configuration variables will be fetched from AWS secrets manager.`
  );

  let responseData;
  const SECRETS_SUFFIX = 'secrets';
  (async () => {
    try {
      logger.info(
        `Secret path >> : ${ENVIRONMENT}/${SERVICE_NAME}/${SECRETS_SUFFIX}`
      );
      responseData = deasyncPromise(
        retrieveSecretsService.getSecrets(
          `${ENVIRONMENT}/${SERVICE_NAME}/${SECRETS_SUFFIX}`
        )
      );
      logger.info(
        `Secret path >> : ${ENVIRONMENT}/${SERVICE_NAME}/${SECRETS_SUFFIX}`
      );
    } catch (error) {
      logger.info(`Unable to fetch secrets. Error : ${error.message}`);
    }
  })();

  // Example usage:
  if (responseData) {
    envData = responseData;
  } else {
    envData = {};
  }
}

const dbConfig = {};

dbConfig.username = envData.DB_USER;
dbConfig.password = envData.DB_PASSWORD;
dbConfig.host = envData.DB_HOST;
dbConfig.dialect = envData.DB_DIALECT;
dbConfig.max = +envData.POOL_MAX;
dbConfig.min = +envData.POOL_MIN;
dbConfig.acquire = envData.POOL_AQUIRE;
dbConfig.idle = envData.POOL_IDEL;
if (envData.NODE_ENV === 'test') {
  dbConfig.database = envData.DB_NOTIFICATION_SERVICE_NAME_TEST;
} else {
  dbConfig.database = envData.DB_NOTIFICATION_SERVICE_NAME;
}
const apiDocsConfig = {};
apiDocsConfig.API_DOCS_USER = envData.API_DOCS_USER;
apiDocsConfig.API_DOCS_PWD = envData.API_DOCS_PWD;

module.exports = { dbConfig, apiDocsConfig, envData };
