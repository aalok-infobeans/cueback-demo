const processMediaService = require('../services/cronServices/processMediaService');
const CronTypes = require('../common/enumerations/CronTypes');
const contextLogger = require('../core/logger');
const db = require('../models');
const Redis = require('../services/redis/RedisClient');

const logger = contextLogger.getContext('', {
  file: 'processMediaCron.js',
});

const execute = async () => {
  logger.info(`Execution started for ${CronTypes.Process_Media_Cron}`);
  let startTime;
  let success = true;
  let err = null;
  try {
    startTime = Date.now();
    const service = processMediaService.create();
    await service.execute();
  } catch (error) {
    err = error.message;
    success = false;
    logger.error(err);
    logger.error(error.stack);
  } finally {
    const executionTime = (Date.now() - startTime) / 1000;
    logger.info(
      `<<<< Time taken to complete ${CronTypes.Process_Media_Cron}: ${executionTime}s , success: ${success} >>>>`
    );
    db.sequelize.close();
    if (!Redis.client) {
      Redis.client = { quit: () => Promise.resolve(true) };
    }
    Redis.client.quit();
  }
};
execute();
