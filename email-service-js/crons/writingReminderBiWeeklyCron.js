const writingReminderService = require('../services/cronServices/WritingReminderService');
const CronTypes = require('../common/enumerations/CronTypes');
const WritingReminderType = require('../common/enumerations/WritingReminderType');
const contextLogger = require('../core/logger');
const userdb = require('../models/usermodels');

const logger = contextLogger.getContext('', {
  file: 'writingReminderBiWeeklyCron.js',
});

const execute = async () => {
  logger.debug(
    `Execution started for ${CronTypes.Writing_Reminder_Bi_Weekly_Cron}`
  );
  let startTime;
  let success = true;
  let err = null;

  try {
    startTime = Date.now();
    const service = writingReminderService.create();
    await service.execute(WritingReminderType.BiWeekly);
  } catch (error) {
    err = error.message;
    success = false;
    logger.error(err);
    logger.error(error.stack);
  } finally {
    const executionTime = (Date.now() - startTime) / 1000;
    logger.info(
      `<<<< Time taken to complete writingReminderBiWeeklyCron.js: ${executionTime}s , success: ${success} >>>>`
    );
    userdb.sequelize.close();
  }
};
execute();
