const UpdateUnsubscribeUserConfig = require('../services/cronServices/UpdateUnsubscribeUserConfig');
const CronTypes = require('../common/enumerations/CronTypes');
const db = require('../models');
const contextLogger = require('../core/logger');

const logger = contextLogger.getContext('', {
  file: 'GetAndSetUnsubscribeUserConfig.js',
});

const execute = async () => {
  logger.debug(
    `Execution started for ${CronTypes.Get_And_Set_Unsubscribe_User_Config}`
  );
  let startTime;
  let success = true;
  let err = null;

  try {
    startTime = Date.now();
    const service = UpdateUnsubscribeUserConfig.create();
    await service.execute();
  } catch (error) {
    err = error.message;
    success = false;
    logger.error(err);
    logger.error(error.stack);
  } finally {
    const executionTime = (Date.now() - startTime) / 1000;
    logger.info(
      `<<<< Time taken to complete GetAndSetUnsubscribeUserConfig.js: ${executionTime}s , success: ${success} >>>>`
    );
    db.sequelize.close();
    process.exit();
  }
};
execute();
