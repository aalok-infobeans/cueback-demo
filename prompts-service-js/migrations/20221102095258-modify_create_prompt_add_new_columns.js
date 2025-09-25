module.exports = {
  async up(queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     */
    return Promise.all([
      queryInterface.addColumn(
        'prompt', // table name
        'is_prompt_of_week',
        {
          type: Sequelize.BOOLEAN,
          allowNull: true,
          defaultValue: false,
        }
      ),
      queryInterface.addColumn(
        'prompt', // table name
        'prompt_of_week_date',
        {
          type: Sequelize.DATE,
          allowNull: true,
        }
      ),
      queryInterface.addColumn(
        'prompt', // table name
        'image',
        {
          type: Sequelize.STRING(200),
          allowNull: false,
        }
      ),
      queryInterface.addColumn(
        'prompt', // table name
        'custom_keywords',
        {
          type: Sequelize.STRING(200),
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
      queryInterface.removeColumn('prompt', 'is_prompt_of_week'),
      queryInterface.removeColumn('prompt', 'prompt_of_week_date'),
      queryInterface.removeColumn('prompt', 'image'),
      queryInterface.removeColumn('prompt', 'custom_keywords'),
    ]);
  },
};
