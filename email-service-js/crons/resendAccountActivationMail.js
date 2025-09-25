const resendAccountActivationMailService = require('../services/cronServices/ResendAccountActivationMailService');
const CronTypes = require('../common/enumerations/CronTypes');
const userdb = require('../models/usermodels');
const contextLogger = require('../core/logger');

const logger = contextLogger.getContext('', {
  file: 'resendAccountActivationMail.js',
});

const execute = async () => {
  logger.debug(
    `Execution started for ${CronTypes.Resend_Account_Activation_Mail_Cron}`
  );
  let startTime;
  let success = true;
  let err = null;

  try {
    startTime = Date.now();
    const service = resendAccountActivationMailService.create();
    await service.execute();
  } catch (error) {
    err = error.message;
    success = false;
    logger.error(err);
    logger.error(error.stack);
  } finally {
    const executionTime = (Date.now() - startTime) / 1000;
    logger.info(
      `<<<< Time taken to complete resendAccountActivationMail.js: ${executionTime}s , success: ${success} >>>>`
    );
    userdb.sequelize.close();
  }
};
execute();
