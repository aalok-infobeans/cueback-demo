const deleteMemoryPermanentlyService = require('../services/cronServices/deleteMemoryPermanentlyService');
const CronTypes = require('../common/enumerations/CronTypes');
const contextLogger = require('../core/logger');
const db = require('../models');

const logger = contextLogger.getContext('', {
  file: 'deleteMemoryPermanentlyCron.js',
});

const execute = async () => {
  logger.info(
    `Execution started for ${CronTypes.Delete_Memory_Permanently_Cron}`
  );
  let startTime;
  let success = true;
  let err = null;
  try {
    startTime = Date.now();
    const service = deleteMemoryPermanentlyService.create();
    await service.execute();
  } catch (error) {
    err = error.message;
    success = false;
    logger.error(err);
    logger.error(error.stack);
  } finally {
    const executionTime = (Date.now() - startTime) / 1000;
    logger.info(
      `<<<< Time taken to complete ${CronTypes.Delete_Memory_Permanently_Cron}: ${executionTime}s , success: ${success} >>>>`
    );
    db.sequelize.close();
  }
};
execute();
