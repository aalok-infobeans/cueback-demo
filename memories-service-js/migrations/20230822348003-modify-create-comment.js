module.exports = {
  async up(queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     */
    return Promise.all([
      queryInterface.addColumn(
        'comment', // table name
        'old_cid',
        {
          type: Sequelize.INTEGER,
          defaultValue: 0,
        }
      ),
      queryInterface.addColumn(
        'comment', // table name
        'approved',
        {
          type: Sequelize.BOOLEAN,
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
      queryInterface.removeColumn('comment', 'old_cid'),
      queryInterface.removeColumn('comment', 'approved'),
    ]);
  },
};
