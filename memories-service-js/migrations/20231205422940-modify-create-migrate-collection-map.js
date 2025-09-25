module.exports = {
  async up(queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     */
    return Promise.all([
      queryInterface.addColumn(
        'migrate_collection_map', // table name
        'cognito_uid',
        {
          type: Sequelize.UUID,
        }
      ),
    ]);
  },

  async down(queryInterface) {
    /**
     * Add reverting commands here.
     */
    return Promise.all([
      queryInterface.removeColumn('migrate_collection_map', 'cognito_uid'),
    ]);
  },
};
