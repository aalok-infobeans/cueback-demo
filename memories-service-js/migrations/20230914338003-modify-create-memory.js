module.exports = {
  up: (queryInterface) => {
    return Promise.all([
      queryInterface.sequelize.query(
        'ALTER TABLE memory CHANGE COLUMN `memory_date` `pinned_display_date` DATETIME NULL DEFAULT NULL'
      ),
    ]);
  },
};
