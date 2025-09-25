module.exports = {
  up: (queryInterface) => {
    return Promise.all([
      queryInterface.sequelize.query(
        `ALTER TABLE user MODIFY COLUMN config JSON NOT NULL DEFAULT ('{"introductoryData":true,"onboardingSeries":true, "welcomePopup":true}')`
      ),
      queryInterface.sequelize.query(
        `UPDATE user SET config = JSON_SET(config, '$.welcomePopup', true)`
      ),
    ]);
  },
};
