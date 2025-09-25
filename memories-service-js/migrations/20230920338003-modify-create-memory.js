module.exports = {
  up: (queryInterface) => {
    return Promise.all([
      queryInterface.sequelize.query(
        'ALTER TABLE memory MODIFY COLUMN `updated_at`  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP'
      ),
    ]);
  },
};
