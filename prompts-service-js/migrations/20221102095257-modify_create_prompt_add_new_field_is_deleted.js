module.exports = {
  async up(queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     */
    return Promise.all([
      queryInterface.addColumn(
        'prompt', // table name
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
    return Promise.all([queryInterface.removeColumn('prompt', 'is_deleted')]);
  },
};
