const cacheMemoryFeedService = require('../services/cronServices/cacheMemoryFeedServiceForInactiveUsers');
const CronTypes = require('../common/enumerations/CronTypes');
const contextLogger = require('../core/logger');
const db = require('../models');
const Redis = require('../services/redis/RedisClient');

const logger = contextLogger.getContext('', {
  file: 'cacheMemoryFeedForInactiveUserCron.js',
});

const execute = async () => {
  logger.info(
    `Execution started for ${CronTypes.Cache_Memory_Feed_For_Inactive_User_Cron}`
  );
  let startTime;
  let success = true;
  let err = null;

  try {
    startTime = Date.now();
    const service = cacheMemoryFeedService.create();
    await service.execute();
  } catch (error) {
    err = error.message;
    success = false;
    logger.error(err);
    logger.error(error.stack);
  } finally {
    const executionTime = (Date.now() - startTime) / 1000;
    logger.info(
      `<<<< Time taken to complete cacheMemoryFeedForInactiveUserCron.js: ${executionTime}s , success: ${success} >>>>`
    );
    db.sequelize.close();
    if (!Redis.client) {
      Redis.client = { quit: () => Promise.resolve(true) };
    }
    Redis.client.quit();
  }
};
execute();
