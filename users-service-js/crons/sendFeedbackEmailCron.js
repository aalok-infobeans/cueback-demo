const SendFeedbackEmailCronService = require('../services/cronServices/SendFeedbackEmailCronService');
const CronTypes = require('../common/enumerations/CronTypes');
const db = require('../models');
const contextLogger = require('../core/logger');

const logger = contextLogger.getContext('', {
  file: 'sendFeedbackEmailCron.js',
});

const execute = async () => {
  logger.debug(`Execution started for ${CronTypes.Send_Feedback_Email_Cron}`);
  let startTime;
  let success = true;
  let err = null;

  try {
    startTime = Date.now();
    const service = SendFeedbackEmailCronService.create();
    await service.execute();
  } catch (error) {
    err = error.message;
    success = false;
    logger.error(err);
    logger.error(error.stack);
  } finally {
    const executionTime = (Date.now() - startTime) / 1000;
    logger.info(
      `<<<< Time taken to complete sendFeedbackEmailCron.js: ${executionTime}s , success: ${success} >>>>`
    );
    db.sequelize.close();
  }
};
execute();
