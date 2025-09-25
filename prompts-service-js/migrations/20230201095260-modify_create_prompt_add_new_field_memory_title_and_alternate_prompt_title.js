module.exports = {
  async up(queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     */
    return Promise.all([
      queryInterface.addColumn(
        'prompt', // table name
        'memory_title',
        {
          type: Sequelize.STRING(500),
        }
      ),
      queryInterface.addColumn(
        'prompt', // table name
        'alternate_prompt_title',
        {
          type: Sequelize.STRING(500),
        }
      ),
    ]);
  },

  async down(queryInterface) {
    /**
     * Add reverting commands here.
     */
    return Promise.all([
      queryInterface.removeColumn('prompt', 'memory_title'),
      queryInterface.removeColumn('prompt', 'alternate_prompt_title'),
    ]);
  },
};
