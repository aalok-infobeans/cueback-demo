module.exports = {
  async up(queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     */
    return Promise.all([
      queryInterface.addColumn(
        'collection', // table name
        'visibility',
        {
          type: Sequelize.TINYINT,
          defaultValue: 1,
        }
      ),
    ]);
  },

  async down(queryInterface) {
    /**
     * Add reverting commands here.
     */
    return Promise.all([
      queryInterface.removeColumn('collection', 'visibility'),
    ]);
  },
};
