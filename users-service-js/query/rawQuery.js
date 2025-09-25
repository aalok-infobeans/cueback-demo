/* eslint-disable no-await-in-loop */
/* eslint-disable no-restricted-syntax */
const db = require('../models');

const updateConfigRecursively = async (config, userID, path = '') => {
  for (const [key, value] of Object.entries(config)) {
    const currentPath = path ? `${path}.${key}` : key;

    if (typeof value === 'boolean') {
      await db.sequelize.query(
        `UPDATE user SET config = json_set(config, '$.${currentPath}', ?) WHERE cognito_uid = ?;`,
        { replacements: [value, userID] }
      );
    } else if (typeof value === 'object' && !Array.isArray(value)) {
      await db.sequelize.query(
        `UPDATE user SET config = json_set(config, '$.${currentPath}', json_merge_patch(ifnull(json_extract(config, '$.${currentPath}'), '{}'), '{}')) WHERE cognito_uid = ?;`,
        { replacements: [userID] }
      );

      // Recursively update nested objects
      await updateConfigRecursively(value, userID, currentPath);
    } else {
      await db.sequelize.query(
        `UPDATE user SET config = json_set(config, '$.${currentPath}', ?) WHERE cognito_uid = ?;`,
        { replacements: [value, userID] }
      );
    }
  }
};

const updateUserConfigDetails = async (reqData) => {
  const configDataBody = reqData.configData;
  await updateConfigRecursively(configDataBody, reqData.userID);
};

const updateUserProfilePicture = async (reqData) => {
  const { providerName, path } = reqData.profilePicture;
  const { userID } = reqData;
  const defaultProfilePicture = '{"upload":"","google":"","apple":""}';
  await db.sequelize.query(
    `UPDATE user SET profile_picture = json_set(IFNULL(profile_picture, '${defaultProfilePicture}'), '$.${providerName}', '${path}') WHERE cognito_uid= '${userID}';`
  );
};

const updateProviderNameInDb = async (reqData) => {
  const { providerName, userID } = reqData;
  await db.sequelize.query(
    `UPDATE user SET provider_name = '${providerName}' WHERE provider_name IS NULL AND cognito_uid= '${userID}';`
  );
};

const updateUnsubscribeUserConfigData = async (reqData) => {
  const { key, value, userID } = reqData;
  await db.sequelize.query(
    `UPDATE user SET config = json_set(config, '$.${key}', '${value}') WHERE cognito_uid= '${userID}';`
  );
};

const updateUnsubscribeUserConfigForBooleanData = async (reqData) => {
  const { key, value, userID } = reqData;
  await db.sequelize.query(
    `UPDATE user SET config = json_set(config, '$.${key}', ${value}) WHERE cognito_uid = '${userID}';`
  );
};

const updateInviteBgImageInDb = async (reqData) => {
  const { imageUrlObject, userID } = reqData;
  const result = await db.sequelize.query(
    `UPDATE user SET invite_background_image = ${imageUrlObject} WHERE cognito_uid= '${userID}';`
  );
  return result;
};

async function fetchUsersForCurrentUTCDateTimeQuery(reqData) {
  const { lowerTimeLimitString, upperTimeLimitString } = reqData;
  const [users] = await db.sequelize.query(
    `SELECT id, first_name, last_name, primary_email, config, cognito_uid, timezone FROM user AS User WHERE TIME(JSON_UNQUOTE(JSON_EXTRACT(JSON_UNQUOTE(JSON_EXTRACT(config, '$.writingReminder')), '$.reminderTime'))) BETWEEN TIME('${lowerTimeLimitString}') AND TIME('${upperTimeLimitString}')`
  );
  return users;
}

async function fetchMigratedUsersID() {
  const [users] = await db.sequelize.query(
    `SELECT user.cognito_uid FROM user RIGHT JOIN migrate_user_map ON migrate_user_map.cognito_uid = user.cognito_uid where user.is_migrated = 1`
  );
  return users;
}

async function getMigratedUsers() {
  const [users] = await db.sequelize.query(`
      SELECT user.cognito_uid, user.profile_picture, migrate_user_map.old_uid, migrate_user_map.new_uid FROM user RIGHT JOIN migrate_user_map ON migrate_user_map.cognito_uid = user.cognito_uid WHERE user.is_msm_user = 1
    `);
  return users;
}

async function isFriendExist(userID) {
  const [friendCount] = await db.sequelize.query(`
  SELECT EXISTS(SELECT 1 FROM friend WHERE is_approved = 2 AND (requester_id ='${userID}' OR requestee_id ='${userID}') LIMIT 1)
    `);
  return friendCount;
}

module.exports = {
  updateUserConfigDetails,
  updateUserProfilePicture,
  updateProviderNameInDb,
  updateUnsubscribeUserConfigData,
  updateUnsubscribeUserConfigForBooleanData,
  updateInviteBgImageInDb,
  fetchUsersForCurrentUTCDateTimeQuery,
  fetchMigratedUsersID,
  getMigratedUsers,
  isFriendExist,
};
