const CronTypes = require('../common/enumerations/CronTypes');
const db = require('../models');
const SendEmailToGiftRecipientService = require('../services/cronServices/SendEmailToGiftRecipientService');

const contextLogger = require('../core/logger');

const logger = contextLogger.getContext('', {
  file: 'sendEmailToGiftRecipientsCron.js',
});

const execute = async () => {
  logger.debug(
    `Execution started for ${CronTypes.Send_Email_To_Gift_Recipient_Cron}`
  );
  let startTime;
  let success = true;
  let err = null;

  try {
    startTime = Date.now();
    const service = SendEmailToGiftRecipientService.create();
    await service.execute();
  } catch (error) {
    err = error.message;
    success = false;
    logger.error(err);
    logger.error(error.stack);
  } finally {
    const executionTime = (Date.now() - startTime) / 1000;
    logger.info(
      `<<<< Time taken to complete sendEmailToGiftRecipientsCron.js: ${executionTime}s , success: ${success} >>>>`
    );
    db.sequelize.close();
  }
};
execute();
