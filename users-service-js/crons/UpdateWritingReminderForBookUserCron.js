const UpdateWritingReminderForBookUserService = require('../services/cronServices/UpdateWritingReminderForBookUserService');
const CronTypes = require('../common/enumerations/CronTypes');
const db = require('../models');
const contextLogger = require('../core/logger');

const logger = contextLogger.getContext('', {
  file: 'UpdateWritingReminderForBookUserCron.js',
});

const execute = async () => {
  logger.debug(
    `Execution started for ${CronTypes.Update_Writing_Reminder_For_Book_Purchase_user}`
  );
  let startTime;
  let success = true;
  let err = null;

  try {
    startTime = Date.now();
    const service = UpdateWritingReminderForBookUserService.create();
    await service.execute();
  } catch (error) {
    err = error.message;
    success = false;
    logger.error(err);
    logger.error(error.stack);
  } finally {
    const executionTime = (Date.now() - startTime) / 1000;
    logger.info(
      `<<<< Time taken to complete UpdateWritingReminderForBookUserCron.js: ${executionTime}s , success: ${success} >>>>`
    );
    db.sequelize.close();
  }
};
execute();
