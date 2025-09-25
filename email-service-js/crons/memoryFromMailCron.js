const memoryFromMailService = require('../services/cronServices/MemoryFromMailService');
const CronTypes = require('../common/enumerations/CronTypes');
const contextLogger = require('../core/logger');
const userdb = require('../models/usermodels');

const logger = contextLogger.getContext('', {
  file: 'memoryFromMailCron.js',
});

const execute = async () => {
  logger.debug(`Execution started for ${CronTypes.Memory_from_mail_cron}`);
  let startTime;
  let success = true;
  let err = null;

  try {
    startTime = Date.now();
    const service = memoryFromMailService.create();
    await service.execute();
  } catch (error) {
    err = error.message;
    success = false;
    logger.error(err);
    logger.error(error.stack);
  } finally {
    const executionTime = (Date.now() - startTime) / 1000;
    logger.info(
      `<<<< Time taken to complete memoryFromMailCron.js: ${executionTime}s , success: ${success} >>>>`
    );
    userdb.sequelize.close();
  }
};
execute();
