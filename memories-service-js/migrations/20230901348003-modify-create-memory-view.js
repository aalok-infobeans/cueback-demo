module.exports = {
  async up(queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     */
    return Promise.all([
      queryInterface.addColumn(
        'memory_view', // table name
        'count',
        {
          type: Sequelize.INTEGER,
          defaultValue: 0,
        }
      ),
      queryInterface.addColumn(
        'memory_view', // table name
        'view_timestamp',
        {
          type: Sequelize.DATE,
          defaultValue: null,
        }
      ),
    ]);
  },

  async down(queryInterface) {
    /**
     * Add reverting commands here.
     */
    return Promise.all([
      queryInterface.removeColumn('memory_view', 'count'),
      queryInterface.removeColumn('memory_view', 'view_timestamp'),
    ]);
  },
};
