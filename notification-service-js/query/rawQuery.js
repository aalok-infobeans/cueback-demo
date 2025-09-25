/* eslint-disable no-await-in-loop */
/* eslint-disable no-restricted-syntax */
const db = require('../models');

const getInteractionEventsCount = async (reqData) => {
  const results = await db.sequelize.query(``, {
    type: db.sequelize.QueryTypes.SELECT,
  });
  return results;
};

async function isNotificationExist(userID) {
  const [notificationCount] = await db.sequelize.query(`
  SELECT EXISTS(SELECT 1 FROM notification WHERE to_user_id ='${userID}' LIMIT 1)
    `);
  return notificationCount;
}

module.exports = { getInteractionEventsCount, isNotificationExist };
