module.exports = {
  async up(queryInterface, Sequelize) {
    return Promise.all([
      queryInterface.addColumn(
        'memory', // table name
        'is_season',
        {
          type: Sequelize.BOOLEAN,
          allowNull: true,
        }
      ),
    ]);
  },

  async down(queryInterface) {
    /**
     * Add reverting commands here.
     */
    return Promise.all([queryInterface.removeColumn('memory', 'is_season')]);
  },
};
