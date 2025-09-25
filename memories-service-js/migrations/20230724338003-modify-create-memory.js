module.exports = {
  async up(queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     */
    return Promise.all([
      queryInterface.addColumn(
        'memory', // table name
        'memory_approve',
        {
          type: Sequelize.TINYINT,
        }
      ),
      queryInterface.addColumn(
        'memory', // table name
        'is_pinned_memory',
        {
          type: Sequelize.TINYINT,
        }
      ),
      queryInterface.addColumn(
        'memory', // table name
        'rating',
        {
          type: Sequelize.TINYINT,
        }
      ),
      queryInterface.addColumn(
        'memory', // table name
        'pinned_date',
        {
          type: Sequelize.DATE,
        }
      ),
      queryInterface.addColumn(
        'memory', // table name
        'memory_date',
        {
          type: Sequelize.DATE,
        }
      ),
    ]);
  },

  async down(queryInterface) {
    /**
     * Add reverting commands here.
     */
    return Promise.all([
      queryInterface.removeColumn('memory', 'memory_approve'),
      queryInterface.removeColumn('memory', 'is_pinned_memory'),
      queryInterface.removeColumn('memory', 'rating'),
      queryInterface.removeColumn('memory', 'pinned_date'),
      queryInterface.removeColumn('memory', 'memory_date'),
    ]);
  },
};
