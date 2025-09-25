/* eslint-disable no-await-in-loop */
/* eslint-disable no-restricted-syntax */
const db = require('../models');
const contextLogger = require('../core/logger');

const logger = contextLogger.getContext('', {
  file: 'UpdateCognitoUuids.js',
});
const updateCognitoUIDInMediaDb = async (reqData) => {
  try {
    const { newCognitoUid, temporaryCognitoUid } = reqData;
    await db.sequelize.query(`SET FOREIGN_KEY_CHECKS=0`);
    await db.sequelize.query(
      `UPDATE media SET media.uploaded_by = '${newCognitoUid}' WHERE media.uploaded_by = '${temporaryCognitoUid}'`
    );
    await db.sequelize.query(`SET FOREIGN_KEY_CHECKS=1`);
  } catch (error) {
    logger.error('Error occurred in updateCognitoUIDInMediaDb ::');
    logger.error(error);
  }
};

module.exports = {
  updateCognitoUIDInMediaDb,
};
