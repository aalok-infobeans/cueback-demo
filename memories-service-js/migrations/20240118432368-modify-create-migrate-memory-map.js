module.exports = {
  async up(queryInterface, Sequelize) {
    return Promise.all([
      queryInterface.addColumn('migrate_memory_map', 'is_deleted', {
        type: Sequelize.BOOLEAN,
        defaultValue: false,
      }),
    ]);
  },
  async down(queryInterface) {
    return Promise.all([
      queryInterface.removeColumn('migrate_memory_map', 'is_deleted'),
    ]);
  },
};
