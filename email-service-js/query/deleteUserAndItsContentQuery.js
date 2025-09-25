const memorydb = require('../models/memorymodels');
const userdb = require('../models/usermodels');
const mediadb = require('../models/mediamodels');
const notificationdb = require('../models/notificationmodels');
const promptdb = require('../models/promptsmodels');

const deletDataFromUserDB = async (userID) => {
  await userdb.sequelize.query(`SET FOREIGN_KEY_CHECKS=0`);
  await userdb.sequelize.query(
    `DELETE FROM user WHERE user.cognito_uid = '${userID}';`
  );
  await userdb.sequelize.query(
    `DELETE FROM blocked_user WHERE blocked_user.user_id = '${userID}';`
  );
  await userdb.sequelize.query(
    `DELETE FROM friend WHERE friend.requester_id = '${userID}';`
  );
  await userdb.sequelize.query(
    `DELETE FROM friend_circle WHERE friend_circle.creator = '${userID}';`
  );
  await userdb.sequelize.query(
    `DELETE FROM user_in_friend_circle WHERE user_in_friend_circle.user_id = '${userID}';`
  );
  await userdb.sequelize.query(
    `DELETE FROM user_degree WHERE user_degree.user_id = '${userID}';`
  );
  await userdb.sequelize.query(
    `DELETE FROM user_club WHERE user_club.user_id = '${userID}';`
  );
  await userdb.sequelize.query(
    `DELETE FROM user_greek_affiliation WHERE user_greek_affiliation.user_id = '${userID}';`
  );
  await userdb.sequelize.query(
    `DELETE FROM user_email_subscribe WHERE user_email_subscribe.user_id = '${userID}';`
  );
  await userdb.sequelize.query(
    `DELETE FROM user_family WHERE user_family.user_id = '${userID}';`
  );
  await userdb.sequelize.query(
    `DELETE FROM user_invite WHERE user_invite.user_id = '${userID}';`
  );
  await userdb.sequelize.query(
    `DELETE FROM user_writing_days WHERE user_writing_days.user_id = '${userID}';`
  );
  await userdb.sequelize.query(
    `DELETE FROM user_writing_days_memory WHERE user_writing_days_memory.user_id = '${userID}';`
  );
  await userdb.sequelize.query(
    `DELETE FROM chat WHERE chat.sender = '${userID}';`
  );
  await userdb.sequelize.query(
    `DELETE FROM migrate_user_map WHERE migrate_user_map.cognito_uid = '${userID}';`
  );
  await userdb.sequelize.query(`SET FOREIGN_KEY_CHECKS=1`);
};

const deletDataFromMemoryDB = async (userID) => {
  await memorydb.sequelize.query(`SET FOREIGN_KEY_CHECKS=0`);
  await memorydb.sequelize.query(
    `DELETE FROM memory WHERE memory.owner_id = '${userID}';`
  );
  await memorydb.sequelize.query(
    `DELETE FROM collection WHERE collection.user_id = '${userID}';`
  );
  await memorydb.sequelize.query(
    `DELETE FROM memory_collaborator WHERE memory_collaborator.user_id = '${userID}';`
  );
  await memorydb.sequelize.query(
    `DELETE FROM comment WHERE comment.user_id = '${userID}';`
  );
  await memorydb.sequelize.query(
    `DELETE FROM reaction WHERE reaction.user_id = '${userID}';`
  );
  await memorydb.sequelize.query(
    `DELETE FROM blocked_content WHERE blocked_content.user_id = '${userID}';`
  );
  await memorydb.sequelize.query(
    `DELETE FROM abuse_content WHERE abuse_content.user_id = '${userID}';`
  );
  await memorydb.sequelize.query(
    `DELETE FROM mindpop WHERE mindpop.user_id = '${userID}';`
  );
  await memorydb.sequelize.query(
    `DELETE FROM memory_share WHERE memory_share.user_id = '${userID}';`
  );
  await memorydb.sequelize.query(
    `DELETE FROM memory_view WHERE memory_view.user_id = '${userID}';`
  );
  await memorydb.sequelize.query(`SET FOREIGN_KEY_CHECKS=1`);
};

const deletDataFromMediaDB = async (userID) => {
  await mediadb.sequelize.query(
    `DELETE FROM media WHERE uploaded_by = '${userID}';`
  );
};

const deletDataFromNotificationDB = async (userID) => {
  await notificationdb.sequelize.query(
    `DELETE FROM notification WHERE from_user_id = '${userID}' or to_user_id = '${userID}';`
  );
};

const deletDataFromPromptDB = async (userID) => {
  await promptdb.sequelize.query(
    `DELETE FROM prompt_memory WHERE user_id = '${userID}';`
  );
  await promptdb.sequelize.query(
    `DELETE FROM prompt_interaction_log WHERE user_id = '${userID}';`
  );
  await promptdb.sequelize.query(
    `DELETE FROM prompt_user_interaction_score WHERE user_id = '${userID}';`
  );
  await promptdb.sequelize.query(
    `DELETE FROM prompt_user_hide WHERE user_id = '${userID}';`
  );
};
module.exports = {
  deletDataFromUserDB,
  deletDataFromMemoryDB,
  deletDataFromMediaDB,
  deletDataFromNotificationDB,
  deletDataFromPromptDB,
};
