module.exports = {
  up: (queryInterface) => {
    return Promise.all([
      queryInterface.sequelize.query(
        'ALTER TABLE memory CHANGE COLUMN memory_approve memory_approve TINYINT NULL DEFAULT 1'
      ),
    ]);
  },
};
