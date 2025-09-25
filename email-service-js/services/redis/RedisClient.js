const redis = require('redis');
const { envData } = require('../../config/config');
const contextLogger = require('../../core/logger');

const logger = contextLogger.getContext('', {
  file: 'redisClient.js',
});
const { REDIS_URL, REDIS_PORT, ENABLE_CACHE = 0 } = envData;
class RedisClient {
  constructor() {
    if (+ENABLE_CACHE) {
      if (!this.client) this.client = this.createInstance();
      else if (!this.client.connected) {
        this.client.quit();
        this.client = this.createInstance();
      }
    }
  }

  createInstance() {
    this.client = redis.createClient({
      url: `redis://${REDIS_URL}:${REDIS_PORT}`,
    });
    this.client.connect(); // In node-redis V4, the client does not automatically connect to the server, need to run .connect()
    this.client.on('error', (error) => {
      logger.error(`Error in connection ${error}`);
    });

    this.client.on('connect', () => {
      logger.info(`Redis connected on port ${REDIS_PORT}`);
    });

    this.client.on('ready', () => {
      logger.info('redisClient connected to redis and ready to use...');
    });

    this.client.on('end', () => {
      logger.info('client disconnected from redis');
    });
    return this.client;
  }
}

module.exports = new RedisClient();
