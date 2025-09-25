module.exports = {
  async up(queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     */
    return Promise.all([
      queryInterface.addColumn(
        'reaction', // table name
        'is_deleted',
        {
          type: Sequelize.BOOLEAN,
          defaultValue: false,
        }
      ),
    ]);
  },

  async down(queryInterface) {
    /**
     * Add reverting commands here.
     */
    return Promise.all([queryInterface.removeColumn('reaction', 'is_deleted')]);
  },
};
