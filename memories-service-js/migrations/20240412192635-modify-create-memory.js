module.exports = {
  async up(queryInterface, Sequelize) {
    return Promise.all([
      queryInterface.renameColumn(
        'memory',
        'pinned_display_date',
        'pinned_display_start_date'
      ),
      queryInterface.addColumn('memory', 'pinned_display_end_date', {
        type: Sequelize.DATE,
        allowNull: true,
      }),
    ]);
  },

  async down(queryInterface, Sequelize) {
    return Promise.all([
      queryInterface.renameColumn(
        'memory',
        'pinned_display_start_date',
        'pinned_display_date'
      ),
      queryInterface.removeColumn('memory', 'pinned_display_end_date'),
    ]);
  },
};
