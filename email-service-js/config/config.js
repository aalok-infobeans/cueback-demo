require('dotenv').config({ path: './../.env' });
const deasyncPromise = require('deasync-promise');
const Joi = require('joi');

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
      DB_USER_SERVICE_NAME: Joi.string()
        .optional()
        .description('User Database name'),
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
      MEDIA_SERVICE_HOSTNAME: Joi.string()
        .optional()
        .description('Media service host name'),
      AWS_SECRET_NAME: Joi.string()
        .optional()
        .description('Secret ID stored in AWS'),
      REDIS_URL: Joi.string().optional().description('Redis host url'),
      REDIS_PORT: Joi.number().optional().description('Redis port number 6379'),
      EMAIL_SENDER_ID: Joi.string().optional().description('Email Sender ID'),
      FROM_EMAIL_ID: Joi.string().optional().description('From email address'),
      EMAIL_USER_NAME: Joi.string().optional().description('SMTP user name'),
      EMAIL_PASSWORD: Joi.string()
        .optional()
        .description('SMTP email password'),
      EMAIL_SERVER: Joi.string()
        .optional()
        .description('Outgoing email server'),
      WEBAPP_BASE_URL: Joi.string()
        .optional()
        .description('Web Application base url'),
      MAILJET_API_SECRET_KEY: Joi.string()
        .optional()
        .description('Mailjet Secret key'),
      MAILJET_API_KEY: Joi.string().optional().description('Mailjet API key'),
      PAGE_SIZE_LIMIT: Joi.number().integer().description('Pagesize limiter'),
      REQUEST_PAYLOAD_SIZE: Joi.string()
        .optional()
        .description('Request Max payload size allowed'),
      S3_PROFILE_PICS_BUCKET: Joi.string()
        .optional()
        .description('S3 bucket name for storing user profile pics.'),
      INTERNAL_CALL_USERNAME: Joi.string()
        .optional()
        .description('Username to be used for internal calls'),
      INTERNAL_CALL_PASSWORD: Joi.string()
        .optional()
        .description('Password to be used for internal calls'),
      PROMPT_RECOMMENDATION_COUNT: Joi.string()
        .optional()
        .description(
          'total number of prompt recommendation to be sent in prompt recommendation email'
        ),
      SEND_GRID_API_KEY: Joi.string()
        .optional()
        .description('SendGrid API Key'),
      PROMPT_SERVICE_HOSTNAME: Joi.string()
        .optional()
        .description('Prompt service host name'),
      NOTIFICATION_SERVICE_HOSTNAME: Joi.string()
        .optional()
        .description('Notification service host name'),
      DEVELOPER_CONTACT_LIST: Joi.string()
        .optional()
        .description('Developer contact list'),
      PRODUCTION_CONTACT_LIST: Joi.string()
        .optional()
        .description('Production contact list'),
      QA_CONTACT_LIST: Joi.string().optional().description('QA contact list'),
      SENDGRID_URL: Joi.string()
        .optional()
        .description('Sendgrid API host URL'),
      PROMPT_RECOMMENDATION_UNSUBSCRIBE_GROUP_ID: Joi.string()
        .optional()
        .description('Prompt Recommendation unsubscribe group ID'),
      WRITING_REMINDERS_UNSUBSCRIBE_GROUP_ID: Joi.string()
        .optional()
        .description('Writing reminder unsubscribe group ID'),
      S3_MSM_IMAGE_BUCKET: Joi.string()
        .optional()
        .description('S3 bg image bucket name'),
      HASH_CODE_LENGTH: Joi.string().optional().description('Hash ID length'),
      HASH_CUSTOM_ALLOWED_CODE: Joi.string()
        .optional()
        .description('allowed characters to create hash code'),
      INVITE_BACKGROUND_IMAGE: Joi.string()
        .optional()
        .description('S3 bg image sub path bucket name'),
      MIGRATED_USER_DEFAULT_PASSWORD: Joi.string()
        .optional()
        .description('Set default password for migrated user'),
      COLLABORATION_CONTACT_LIST: Joi.string()
        .optional()
        .description('Collaboration contact list'),
      S3_MIGRATED_BUCKET: Joi.string()
        .optional()
        .description('S3 migrated bucket name'),
      DB_MEMORY_SERVICE_NAME: Joi.string()
        .optional()
        .description('Memory Database name'),
      DB_PROMPT_SERVICE_NAME: Joi.string()
        .optional()
        .description('Prompt Database name'),
      DB_MEDIA_SERVICE_NAME: Joi.string()
        .optional()
        .description('Media Database name'),
      DB_NOTIFICATION_SERVICE_NAME: Joi.string()
        .optional()
        .description('Notification Database name'),
      SURVEY_UNSUBSCRIBE_GROUP: Joi.number()
        .integer()
        .optional()
        .description('Survey unsubscribe group ID'),
      COMMENT_FETCH_LIMIT: Joi.number()
        .integer()
        .optional()
        .description('Comment fetch limit for daily notification summary'),
      REPLY_FETCH_LIMIT: Joi.number()
        .integer()
        .optional()
        .description('Reply fetch limit for daily notification summary'),
      MEMORY_FETCH_LIMIT: Joi.number()
        .integer()
        .optional()
        .description('Memory fetch limit for daily notification summary'),
      MAX_MEMORY_DESCRIPTION_CHAR_LIMIT: Joi.number()
        .integer()
        .optional()
        .description(
          'Memory max character limit for daily notification summary'
        ),
      MAX_MEMORY_TITLE_CHAR_LIMIT: Joi.number()
        .integer()
        .optional()
        .description(
          'Memory title max character limit for daily notification summary'
        ),
      MAX_COMMENT_DESCRIPTION_CHAR_LIMIT: Joi.number()
        .integer()
        .optional()
        .description(
          'Comment max character limit for daily notification summary'
        ),
      MAX_REPLY_DESCRIPTION_CHAR_LIMIT: Joi.number()
        .integer()
        .optional()
        .description(
          'Reply max character limit for daily notification summary'
        ),
      MEMORY_ACTIVITY_NOTIFICATION_UNSUBSCRIBE_GROUP: Joi.number()
        .integer()
        .optional()
        .description('Memory activity notification unsubscribe group'),
      RECAP_EMAIL_MIN_STATS_SCORE: Joi.number()
        .integer()
        .optional()
        .description('Recap minimum stats value'),
      MAIL_MEMORY_EMAIL_ADDRESS: Joi.string()
        .optional()
        .description('Email address used for memory from mail feature'),
      MAIL_MEMORY_EMAIL_PASSWORD: Joi.string()
        .optional()
        .description(
          'Password for email address used for memory from mail feature'
        ),
      JWT_SECRET_CODE: Joi.string()
        .optional()
        .description('Secret code for jwt token used in unsubscribe link'),
      TOKEN_EXPIRE_TIME: Joi.string()
        .optional()
        .description('jwt token expire time'),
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
  try {
    responseData = deasyncPromise(
      retrieveSecretsService.getSecrets(
        `${ENVIRONMENT}/${SERVICE_NAME}/${SECRETS_SUFFIX}`
      )
    );

    logger.info(`Secrets fetched from secrets manager.`);
  } catch (err) {
    logger.info(`Unable to fetch secrets. Error : ${err.message}`);
  }
  envData = responseData;
}
const dbConfig = {};
const serviceDatabaseName = {};

dbConfig.username = envData.DB_USER;
dbConfig.password = envData.DB_PASSWORD;
dbConfig.host = envData.DB_HOST;
dbConfig.dialect = envData.DB_DIALECT;
dbConfig.max = +envData.POOL_MAX;
dbConfig.min = +envData.POOL_MIN;
dbConfig.acquire = envData.POOL_AQUIRE;
dbConfig.idle = envData.POOL_IDEL;
if (envData.NODE_ENV === 'test') {
  dbConfig.database = envData.DB_USER_SERVICE_NAME_TEST;
} else {
  serviceDatabaseName.userdb = envData.DB_USER_SERVICE_NAME;
  serviceDatabaseName.memorydb = envData.DB_MEMORY_SERVICE_NAME;
  serviceDatabaseName.mediadb = envData.DB_MEDIA_SERVICE_NAME;
  serviceDatabaseName.promptdb = envData.DB_PROMPT_SERVICE_NAME;
  serviceDatabaseName.notificationdb = envData.DB_NOTIFICATION_SERVICE_NAME;
}
const apiDocsConfig = {};
apiDocsConfig.API_DOCS_USER = envData.API_DOCS_USER;
apiDocsConfig.API_DOCS_PWD = envData.API_DOCS_PWD;

module.exports = { dbConfig, apiDocsConfig, envData, serviceDatabaseName };
