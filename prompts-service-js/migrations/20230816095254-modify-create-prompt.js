module.exports = {
  async up(queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     */
    return Promise.all([
      queryInterface.addColumn(
        'prompt', // table name
        'is_challenge_prompt',
        {
          type: Sequelize.BOOLEAN,
          defaultValue: false,
        }
      ),
      queryInterface.addColumn(
        'prompt', // table name
        'challenge_prompt_position',
        {
          type: Sequelize.INTEGER,
        }
      ),
      queryInterface.addColumn(
        'prompt', // table name
        'challenge_prompt_image',
        {
          type: Sequelize.STRING(255),
        }
      ),
      queryInterface.addColumn(
        'prompt', // table name
        'challenge_prompt_header',
        {
          type: Sequelize.STRING(50),
        }
      ),
      queryInterface.addColumn(
        'prompt', // table name
        'challenge_group',
        {
          type: Sequelize.STRING(10),
        }
      ),
      queryInterface.addColumn(
        'prompt', // table name
        'challenge_id',
        {
          type: Sequelize.INTEGER,
        }
      ),
      queryInterface.addColumn(
        'prompt', // table name
        'default_description',
        {
          type: Sequelize.TEXT,
        }
      ),
      queryInterface.addColumn(
        'prompt', // table name
        'is_migrate',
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
    return Promise.all([
      queryInterface.removeColumn('prompt', 'is_challenge_prompt'),
      queryInterface.removeColumn('prompt', 'challenge_prompt_position'),
      queryInterface.removeColumn('prompt', 'challenge_prompt_image'),
      queryInterface.removeColumn('prompt', 'challenge_prompt_header'),
      queryInterface.removeColumn('prompt', 'challenge_group'),
      queryInterface.removeColumn('prompt', 'challenge_id'),
      queryInterface.removeColumn('prompt', 'default_description'),
      queryInterface.removeColumn('prompt', 'is_migrate'),
    ]);
  },
};
