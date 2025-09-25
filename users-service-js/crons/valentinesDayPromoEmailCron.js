const ValentinesDayPromoEmailService = require('../services/cronServices/ValentinesDayPromoEmailService');
const db = require('../models');
const CronTypes = require('../common/enumerations/CronTypes');
const contextLogger = require('../core/logger');

const logger = contextLogger.getContext('', {
  file: 'valentimesDayPromoEmailCron.js',
});

const execute = async () => {
  logger.debug = `Execution started for ${CronTypes.Valentines_Day_Promo_Email_Cron}`;
  let startTime;
  let success = true;
  let err = null;

  try {
    startTime = Date.now();
    const service = ValentinesDayPromoEmailService.create();
    await service.execute();
  } catch (error) {
    err = error.message;
    success = false;
    logger.error(err);
    logger.error(error.stack);
  } finally {
    const executionTime = (Date.now() - startTime) / 1000;
    logger.info(
      `<<<< Time taken to complete valentimesDayPromoEmailCron.js: ${executionTime}s , success: ${success} >>>>`
    );
    db.sequelize.close();
  }
};

execute();
