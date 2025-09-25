const cacheCuesService = require('../services/cronServices/cacheCuesService');
const CronTypes = require('../common/enumerations/CronTypes');
const contextLogger = require('../core/logger');
const Redis = require('../services/redis/RedisClient');

const logger = contextLogger.getContext('', {
  file: 'cacheCuesCron.js',
});

const execute = async () => {
  logger.info(`Execution started for ${CronTypes.Cache_Cues_Cron}`);
  let startTime;
  let success = true;
  let err = null;
  try {
    startTime = Date.now();
    const service = cacheCuesService.create();
    await service.execute();
  } catch (error) {
    err = error.message;
    success = false;
    logger.error(err);
    logger.error(error.stack);
  } finally {
    const executionTime = (Date.now() - startTime) / 1000;
    logger.info(
      `<<<< Time taken to complete cacheCuesCron.js: ${executionTime}s , success: ${success} >>>>`
    );
    if (!Redis.client) {
      Redis.client = { quit: () => Promise.resolve(true) };
    }
    Redis.client.quit();
  }
};
execute();
