module.exports = {
  up: (queryInterface) => {
    return Promise.all([
      queryInterface.sequelize.query(
        'ALTER TABLE user DROP COLUMN is_reffered'
      ),
      queryInterface.sequelize.query(
        'ALTER TABLE user ADD COLUMN is_reffered TINYINT(1) NOT NULL DEFAULT 0'
      ),
    ]);
  },
};
