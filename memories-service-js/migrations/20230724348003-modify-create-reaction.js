module.exports = {
  async up(queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     */
    return Promise.all([
      queryInterface.addColumn(
        'reaction', // table name
        'media_id',
        {
          type: Sequelize.BIGINT(20),
        }
      ),
    ]);
  },

  async down(queryInterface) {
    /**
     * Add reverting commands here.
     */
    return Promise.all([queryInterface.removeColumn('reaction', 'media_id')]);
  },
};
