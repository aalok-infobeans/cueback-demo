/* eslint-disable no-await-in-loop */
/* eslint-disable no-restricted-syntax */
const db = require('../models');
const contextLogger = require('../core/logger');

const logger = contextLogger.getContext('', {
  file: 'UpdateCognitoUuids.js',
});

const updateCognitoUIDInMemoryDb = async (reqData) => {
  try {
    const { newCognitoUid, temporaryCognitoUid } = reqData;
    await db.sequelize.query(`SET FOREIGN_KEY_CHECKS=0`);
    await db.sequelize.query(
      `UPDATE memory SET memory.owner_id = '${newCognitoUid}' WHERE memory.owner_id = '${temporaryCognitoUid}'`
    );
    await db.sequelize.query(
      `UPDATE collection SET collection.user_id = '${newCognitoUid}' WHERE collection.user_id = '${temporaryCognitoUid}'`
    );
    await db.sequelize.query(
      `UPDATE memory_collaborator SET memory_collaborator.user_id = '${newCognitoUid}' WHERE memory_collaborator.user_id = '${temporaryCognitoUid}'`
    );
    await db.sequelize.query(
      `UPDATE comment SET comment.user_id = '${newCognitoUid}' WHERE comment.user_id = '${temporaryCognitoUid}'`
    );
    await db.sequelize.query(
      `UPDATE reaction SET reaction.user_id = '${newCognitoUid}' WHERE reaction.user_id = '${temporaryCognitoUid}'`
    );
    await db.sequelize.query(
      `UPDATE blocked_content SET blocked_content.user_id = '${newCognitoUid}' WHERE blocked_content.user_id = '${temporaryCognitoUid}'`
    );
    await db.sequelize.query(
      `UPDATE abuse_content SET abuse_content.user_id = '${newCognitoUid}' WHERE abuse_content.user_id = '${temporaryCognitoUid}'`
    );
    await db.sequelize.query(
      `UPDATE mindpop SET mindpop.user_id = '${newCognitoUid}' WHERE mindpop.user_id = '${temporaryCognitoUid}'`
    );
    await db.sequelize.query(
      `UPDATE memory_share SET memory_share.user_id = '${newCognitoUid}' WHERE memory_share.user_id = '${temporaryCognitoUid}'`
    );
    await db.sequelize.query(
      `UPDATE memory_view SET memory_view.user_id = '${newCognitoUid}' WHERE memory_view.user_id = '${temporaryCognitoUid}'`
    );
    await db.sequelize.query(
      `UPDATE memory_book SET memory_book.user_id = '${newCognitoUid}' WHERE memory_book.user_id = '${temporaryCognitoUid}'`
    );

    await db.sequelize.query(`SET FOREIGN_KEY_CHECKS=1`);
  } catch (error) {
    logger.error('Error occurred in updateCognitoUIDInMemoryDb ::');
    logger.error(error);
  }
};

module.exports = {
  updateCognitoUIDInMemoryDb,
};
