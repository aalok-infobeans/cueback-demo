module.exports = {
  up: (queryInterface) => {
    return Promise.all([
      queryInterface.sequelize.query(
        'CREATE INDEX index_user ON user (cognito_uid, status)'
      ),
    ]);
  },
  down: (queryInterface) => {
    return Promise.all([
      queryInterface.sequelize.query('ALTER TABLE user DROP INDEX index_user'),
    ]);
  },
};
