const SummerUpdateEmailBlastService = require('../services/cronServices/SummerUpdateEmailBlastService');
const CronTypes = require('../common/enumerations/CronTypes');
const userdb = require('../models/usermodels');
const contextLogger = require('../core/logger');

const logger = contextLogger.getContext('', {
  file: 'SummerUpdateEmailCron.js',
});

const execute = async () => {
  logger.debug(`Execution started for ${CronTypes.Summer_update_email_cron}`);
  let startTime;
  let success = true;
  let err = null;

  try {
    startTime = Date.now();
    const service = SummerUpdateEmailBlastService.create();
    await service.execute();
  } catch (error) {
    err = error.message;
    success = false;
    logger.error(err);
    logger.error(error.stack);
  } finally {
    const executionTime = (Date.now() - startTime) / 1000;
    logger.info(
      `<<<< Time taken to complete SummerUpdateEmailCron.js: ${executionTime}s , success: ${success} >>>>`
    );
    userdb.sequelize.close();
  }
};
execute();
