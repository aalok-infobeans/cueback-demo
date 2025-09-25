module.exports = {
  async up(queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     */
    return Promise.all([
      queryInterface.addColumn(
        'memory', // table name
        'published_at',
        {
          type: Sequelize.DATE,
          allowNull: true,
        }
      ),
      queryInterface.addColumn(
        'memory', // table name
        'latitude',
        {
          type: Sequelize.FLOAT(11, 7),
          allowNull: true,
        }
      ),
      queryInterface.addColumn(
        'memory', // table name
        'longitude',
        {
          type: Sequelize.FLOAT(11, 7),
          allowNull: true,
        }
      ),
    ]);
  },

  async down(queryInterface) {
    /**
     * Add reverting commands here.
     */
    return Promise.all([
      queryInterface.removeColumn('memory', 'published_at'),
      queryInterface.removeColumn('memory', 'latitude'),
      queryInterface.removeColumn('memory', 'longitude'),
    ]);
  },
};
