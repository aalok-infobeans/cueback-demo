const { program } = require('commander');
const cacheUserMemoriesService = require('../services/cronServices/cacheUserMemoriesService');
const CronTypes = require('../common/enumerations/CronTypes');
const contextLogger = require('../core/logger');
const db = require('../models');
const Redis = require('../services/redis/RedisClient');

const logger = contextLogger.getContext('', {
  file: 'cacheUserMemoriesCron.js',
});

// We can run this script in two ways:
// 1.To create cache for specific users we need to run below command. Make sure cognito id should be space separated.
// Example: node ./crons/cacheUserMemoriesCron.js --cognitoIDs cd4f6b79-137c-4813-91d2-81f73c623976 2d329e0f-18a2-417d-9850-b55d3946bb40
// 2.To create cache for all users
// Example: node ./crons/cacheUserMemoriesCron.js

const execute = async () => {
  logger.info(`Execution started for ${CronTypes.Cache_User_Memories_Cron}`);
  let startTime;
  let success = true;
  let err = null;
  try {
    startTime = Date.now();
    program.option('-l, --cognitoIDs <items...>', 'An array of string values');
    program.parse(process.argv);
    const options = program.opts();
    const { cognitoIDs } = options;
    if (cognitoIDs) {
      logger.info(`List of cognitoIDs: ${cognitoIDs}`);
    }
    const service = cacheUserMemoriesService.create();
    await service.execute(cognitoIDs);
  } catch (error) {
    err = error.message;
    success = false;
    logger.error(err);
    logger.error(error.stack);
  } finally {
    const executionTime = (Date.now() - startTime) / 1000;
    logger.info(
      `<<<< Time taken to complete cacheUserMemoriesCron.js: ${executionTime}s , success: ${success} >>>>`
    );
    db.sequelize.close();
    if (!Redis.client) {
      Redis.client = { quit: () => Promise.resolve(true) };
    }
    Redis.client.quit();
  }
};
execute();
