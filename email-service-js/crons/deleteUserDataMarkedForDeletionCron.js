const DeleteUserDataMarkedForDeletionService = require('../services/cronServices/DeleteUserDataMarkedForDeletionService');
const CronTypes = require('../common/enumerations/CronTypes');
const userdb = require('../models/usermodels');
const contextLogger = require('../core/logger');

const logger = contextLogger.getContext('', {
  file: 'deleteUserDataMarkedForDeletionCron.js',
});

const execute = async () => {
  logger.debug(
    `Execution started for ${CronTypes.Delete_user_data_marked_for_deletion}`
  );
  let startTime;
  let success = true;
  let err = null;

  try {
    startTime = Date.now();
    const service = DeleteUserDataMarkedForDeletionService.create();
    await service.execute();
  } catch (error) {
    err = error.message;
    success = false;
    logger.error(err);
    logger.error(error.stack);
  } finally {
    const executionTime = (Date.now() - startTime) / 1000;
    logger.info(
      `<<<< Time taken to complete deleteUserDataMarkedForDeletionCron.js: ${executionTime}s , success: ${success} >>>>`
    );
    userdb.sequelize.close();
  }
};
execute();
