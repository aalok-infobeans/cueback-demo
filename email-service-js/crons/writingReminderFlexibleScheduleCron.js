const writingReminderFlexibleScheduleService = require('../services/cronServices/WritingReminderFlexibleScheduleService');
const userdb = require('../models/usermodels');
const contextLogger = require('../core/logger');

const logger = contextLogger.getContext('', {
  file: 'writingRemindeFlexibleScheduleCron.js',
});

const execute = async () => {
  logger.debug(`Execution started for writing reminder cron`);
  let startTime;
  let success = true;
  let err = null;

  try {
    startTime = Date.now();
    const service = writingReminderFlexibleScheduleService.create();
    await service.execute();
  } catch (error) {
    err = error.message;
    success = false;
    logger.error(err);
    logger.error(error.stack);
  } finally {
    const executionTime = (Date.now() - startTime) / 1000;
    logger.info(
      `<<<< Time taken to complete writingReminderCron.js: ${executionTime}s , success: ${success} >>>>`
    );
    userdb.sequelize.close();
  }
};
execute();
