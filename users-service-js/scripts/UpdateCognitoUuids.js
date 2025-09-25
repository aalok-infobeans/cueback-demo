/* eslint-disable no-await-in-loop */
/* eslint-disable no-restricted-syntax */
const db = require('../models');
const contextLogger = require('../core/logger');

const logger = contextLogger.getContext('', {
  file: 'UpdateCognitoUuids.js',
});

const updateCognitoUIDInUserDb = async (reqData) => {
  try {
    const { newCognitoUid, temporaryCognitoUid } = reqData;
    await db.sequelize.query(`SET FOREIGN_KEY_CHECKS=0`);
    await db.sequelize.query(
      `UPDATE user SET user.cognito_uid = '${newCognitoUid}' WHERE user.cognito_uid = '${temporaryCognitoUid}'`
    );
    await db.sequelize.query(
      `UPDATE blocked_user SET blocked_user.user_id = '${newCognitoUid}' WHERE blocked_user.user_id = '${temporaryCognitoUid}'`
    );
    await db.sequelize.query(
      `UPDATE friend SET friend.requester_id = '${newCognitoUid}' WHERE friend.requester_id = '${temporaryCognitoUid}'`
    );
    await db.sequelize.query(
      `UPDATE friend SET friend.requestee_id = '${newCognitoUid}' WHERE friend.requestee_id = '${temporaryCognitoUid}'`
    );
    await db.sequelize.query(
      `UPDATE friend_circle SET friend_circle.creator = '${newCognitoUid}' WHERE friend_circle.creator = '${temporaryCognitoUid}'`
    );
    await db.sequelize.query(
      `UPDATE user_in_friend_circle SET user_in_friend_circle.user_id = '${newCognitoUid}' WHERE user_in_friend_circle.user_id = '${temporaryCognitoUid}'`
    );
    await db.sequelize.query(
      `UPDATE user_degree SET user_degree.user_id = '${newCognitoUid}' WHERE user_degree.user_id = '${temporaryCognitoUid}'`
    );
    await db.sequelize.query(
      `UPDATE user_club SET user_club.user_id = '${newCognitoUid}' WHERE user_club.user_id = '${temporaryCognitoUid}'`
    );
    await db.sequelize.query(
      `UPDATE user_greek_affiliation SET user_greek_affiliation.user_id = '${newCognitoUid}' WHERE user_greek_affiliation.user_id = '${temporaryCognitoUid}'`
    );
    await db.sequelize.query(
      `UPDATE user_email_subscribe SET user_email_subscribe.user_id = '${newCognitoUid}' WHERE user_email_subscribe.user_id = '${temporaryCognitoUid}'`
    );
    await db.sequelize.query(
      `UPDATE user_family SET user_family.user_id = '${newCognitoUid}' WHERE user_family.user_id = '${temporaryCognitoUid}'`
    );
    await db.sequelize.query(
      `UPDATE user_invite SET user_invite.user_id = '${newCognitoUid}' WHERE user_invite.user_id = '${temporaryCognitoUid}'`
    );
    await db.sequelize.query(
      `UPDATE user_writing_days SET user_writing_days.user_id = '${newCognitoUid}' WHERE user_writing_days.user_id = '${temporaryCognitoUid}'`
    );
    await db.sequelize.query(
      `UPDATE user_writing_days_memory SET user_writing_days_memory.user_id = '${newCognitoUid}' WHERE user_writing_days_memory.user_id = '${temporaryCognitoUid}'`
    );
    await db.sequelize.query(
      `UPDATE chat SET chat.sender = '${newCognitoUid}' WHERE chat.sender = '${temporaryCognitoUid}'`
    );
    await db.sequelize.query(
      `UPDATE migrate_user_map SET migrate_user_map.cognito_uid = '${newCognitoUid}' WHERE migrate_user_map.cognito_uid = '${temporaryCognitoUid}'`
    );
    await db.sequelize.query(`SET FOREIGN_KEY_CHECKS=1`);
  } catch (error) {
    logger.error('Error occurred in updateCognitoUIDInUserDb ::');
    logger.error(error);
  }
};

module.exports = {
  updateCognitoUIDInUserDb,
};
