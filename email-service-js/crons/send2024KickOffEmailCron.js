const send2024KickOffEmailCronService = require('../services/cronServices/Send2024KickOffEmailCronService');
const CronTypes = require('../common/enumerations/CronTypes');
const userdb = require('../models/usermodels');
const contextLogger = require('../core/logger');

const logger = contextLogger.getContext('', {
  file: 'send2024KickOffEmailCron.js',
});

const execute = async () => {
  logger.debug(
    `Execution started for ${CronTypes.Send_2024_Kickoff_Email_Cron}`
  );
  let startTime;
  let success = true;
  let err = null;

  try {
    startTime = Date.now();
    const service = send2024KickOffEmailCronService.create();
    await service.execute();
  } catch (error) {
    err = error.message;
    success = false;
    logger.error(err);
    logger.error(error.stack);
  } finally {
    const executionTime = (Date.now() - startTime) / 1000;
    logger.info(
      `<<<< Time taken to complete send2024KickOffEmailCron.js: ${executionTime}s , success: ${success} >>>>`
    );
    userdb.sequelize.close();
  }
};
execute();
