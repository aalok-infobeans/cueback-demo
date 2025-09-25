module.exports = {
  up: (queryInterface) => {
    return Promise.all([
      queryInterface.sequelize.query(
        `ALTER TABLE user ADD COLUMN config JSON NOT NULL DEFAULT ('{"introductoryData":true,"onboardingSeries":true}')`
      ),
    ]);
  },
  down: (queryInterface) => {
    return Promise.all([
      queryInterface.sequelize.query('ALTER TABLE user DROP COLUMN config '),
    ]);
  },
};
