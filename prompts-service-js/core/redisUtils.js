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
  logger.info(`<<isRedisCache>>::${cache}`);
  return cache;
};

const getCachedData = async (key) => {
  try {
    const isCache = isRedisCache();
    if (isCache) {
      const cachedResult = await Redis.client.get(key);
      // logger.info(`@@ cached result for key: ${key}:: ${cachedResult}`);
      return JSON.parse(cachedResult);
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

const getMemoryCacheKeysAndDelete = async (keyPattern) => {
  try {
    const patternToMatch = `${keyPattern}-*`;
    const resultKeyArr = await Redis.client.keys(patternToMatch);
    if (resultKeyArr && resultKeyArr.length) {
      for (let i = 0; i < resultKeyArr.length; i += 1) {
        const keyToDelete = resultKeyArr[i];
        // eslint-disable-next-line no-await-in-loop
        await deleteCachedData(keyToDelete);
      }
    } else {
      logger.info(`No memory cache keys found for key: ${keyPattern} `);
    }
  } catch (err) {
    logger.error(
      `Unable to delete cached data for key: ${keyPattern} due to error:${err}`
    );
    logger.error(err.stack);
  }
};

module.exports = {
  creatNewKeyFromObject,
  getCachedData,
  setDataIntoCache,
  deleteCachedData,
  getMemoryCacheKeysAndDelete,
};
