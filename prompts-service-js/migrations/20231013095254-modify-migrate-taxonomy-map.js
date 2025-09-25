module.exports = {
  async up(queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     */
    return Promise.all([
      queryInterface.addColumn(
        'migrate_taxonomy_map', // table name
        'old_category_id',
        {
          type: Sequelize.INTEGER,
        }
      ),
    ]);
  },

  async down(queryInterface) {
    /**
     * Add reverting commands here.
     */
    return Promise.all([
      queryInterface.removeColumn('migrate_taxonomy_map', 'old_category_id'),
    ]);
  },
};
