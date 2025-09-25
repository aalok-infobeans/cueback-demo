/* eslint-disable no-restricted-syntax */
/* eslint-disable no-await-in-loop */
const { program } = require('commander');
const userdb = require('../models/usermodels');
const memorydb = require('../models/memorymodels');
const mediadb = require('../models/mediamodels');
const notificationdb = require('../models/notificationmodels');
const promptdb = require('../models/promptsmodels');

const {
  deletDataFromUserDB,
  deletDataFromMemoryDB,
  deletDataFromMediaDB,
  deletDataFromNotificationDB,
  deletDataFromPromptDB,
} = require('../query/deleteUserAndItsContentQuery');
const Redis = require('../services/redis/RedisClient');
const contextLogger = require('../core/logger');

const logger = contextLogger.getContext('', {
  file: 'DeleteUserAndAssociatedData.js',
});

// 1.To delete user and its content permanently. Make sure cognito id should be space separated.
// Example: node ./crons/DeleteUserAndAssociatedData.js --userIDs cd4f6b79-137c-4813-91d2-81f73c623976 2d329e0f-18a2-417d-9850-b55d3946bb40

const execute = async () => {
  let startTime;
  let success = true;
  let err = null;
  try {
    startTime = Date.now();
    program.option('-l, --userIDs <items...>', 'An array of string values');
    program.parse(process.argv);
    const options = program.opts();
    const { userIDs } = options;
    if (!userIDs) {
      logger.info(`userIDs is missing`);
      process.exit();
    }
    for (const userID of userIDs) {
      await deletDataFromUserDB(userID);
      await deletDataFromMemoryDB(userID);
      await deletDataFromMediaDB(userID);
      await deletDataFromNotificationDB(userID);
      await deletDataFromPromptDB(userID);
    }
  } catch (error) {
    err = error.message;
    success = false;
    logger.error(err);
    logger.error(error.stack);
  } finally {
    const executionTime = (Date.now() - startTime) / 1000;
    logger.info(
      `<<<< Time taken to complete DeleteUserAndAssociatedData.js: ${executionTime}s , success: ${success} >>>>`
    );
    userdb.sequelize.close().then(() => {
      logger.info('User database connection closed successfully!');
    });
    memorydb.sequelize.close().then(() => {
      logger.info('Memory database connection closed successfully!');
    });
    mediadb.sequelize.close().then(() => {
      logger.info('Memory database connection closed successfully!');
    });
    notificationdb.sequelize.close().then(() => {
      logger.info('Memory database connection closed successfully!');
    });
    promptdb.sequelize.close().then(() => {
      logger.info('Memory database connection closed successfully!');
    });
    Redis.client.quit().then(() => {
      logger.info('Redis Connection closed successfully!');
    });
  }
};
execute();
