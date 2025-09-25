const ReenegementEmailService = require('../services/cronServices/ReenegementEmailService');
const userdb = require('../models/usermodels');
const CronTypes = require('../common/enumerations/CronTypes');
const contextLogger = require('../core/logger');

const logger = contextLogger.getContext('', {
  file: 'reengagementEmailCron.js',
});

const execute = async () => {
  logger.debug = `Execution started for ${CronTypes.Reengagement_Email_For_User_With_Memories_Cron}`;
  let startTime;
  let success = true;
  let err = null;

  try {
    startTime = Date.now();
    const service = ReenegementEmailService.create();
    await service.execute();
  } catch (error) {
    err = error.message;
    success = false;
    logger.error(err);
    logger.error(error.stack);
  } finally {
    const executionTime = (Date.now() - startTime) / 1000;
    logger.info(
      `<<<< Time taken to complete reengagementEmailCron.js: ${executionTime}s , success: ${success} >>>>`
    );
    userdb.sequelize.close().then(() => {
      logger.info('User database connection closed successfully!');
    });
  }
};

execute();
