const Typesense = require('typesense');
const { envData } = require('../../config/config');
const contextLogger = require('../../core/logger');

const logger = contextLogger.getContext('', {
  file: 'TypesenseClient.js',
});

const env = process.env.ENVIRONMENT;
const logLevel = env === 'production' ? 'info' : 'debug';
const {
  TYPESENSE_HOST_URL,
  TYPESENSE_PORT,
  TYPESENSE_PROTOCOL,
  ENABLE_GLOBAL_SEARCH = 0,
  TYPESENSE_MASTER_KEY,
  TYPESENSE_CONNECTION_TIMEOUT,
  TYPESENSE_RETRY_NUMBER,
} = envData;
class TypesenseClient {
  constructor() {
    if (+ENABLE_GLOBAL_SEARCH) {
      if (!this.client) this.client = this.createInstance();
    }
  }

  createInstance() {
    try {
      this.client = new Typesense.Client({
        nodes: [
          {
            host: TYPESENSE_HOST_URL,
            port: TYPESENSE_PORT,
            protocol: TYPESENSE_PROTOCOL,
          },
        ],
        apiKey: TYPESENSE_MASTER_KEY,
        numRetries: TYPESENSE_RETRY_NUMBER, // A total of 4 tries (1 original try + 3 retries)
        connectionTimeoutSeconds: TYPESENSE_CONNECTION_TIMEOUT,
        logLevel,
      });

      // console.log(this.client);
      return this.client;
    } catch (error) {
      logger.error(' Error occurred in the createInstance of Typesense ::');
      logger.error(error.stack);
      throw error;
    }
  }
}

module.exports = new TypesenseClient();
