const Redis = require('../services/redis/RedisClient');
const contextLogger = require('./logger');

const logger = contextLogger.getContext('', {
  file: 'redisUtils.js',
});

const creatNewKeyFromObject = (obj = {}) => {
  // eslint-disable-next-line no-useless-escape
  return JSON.stringify(obj).replace(/\"/g, '');
};

const isRedisCache = () => {
  let cache = false;
  if (Redis.client) {
    cache = true;
  }
  // generates a lot of logs
  // logger.info(`<<isRedisCache>>::${cache}`);
  return cache;
};

const getCachedData = async (key) => {
  try {
    const isCache = isRedisCache();
    if (isCache) {
      const cachedResult = await Redis.client.get(key);
      if (cachedResult) {
        logger.info(`@@ cached result served for key: ${key}`);
        return JSON.parse(cachedResult);
      }
    }
    return null;
  } catch (error) {
    logger.error(
      `Unable to parse cached result for key: ${key} due to error:${error}`
    );
    logger.error(error.stack);
  }
  return null;
};

const setDataIntoCache = async (key, data) => {
  try {
    const isCache = isRedisCache();
    if (isCache) {
      await Redis.client.set(key, JSON.stringify(data));
    }
  } catch (error) {
    logger.error(
      `Unable to set data into cache for key: ${key} due to error:${error}`
    );
    logger.error(error.stack);
  }
};

const deleteCachedData = async (key) => {
  try {
    const isCache = isRedisCache();
    if (isCache) {
      await Redis.client.del(key);
    }
  } catch (error) {
    logger.error(
      `Unable to delete cached data for key: ${key} due to error:${error}`
    );
    logger.error(error.stack);
  }
};

module.exports = {
  creatNewKeyFromObject,
  getCachedData,
  setDataIntoCache,
  deleteCachedData,
};
