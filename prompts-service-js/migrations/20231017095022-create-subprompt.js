module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('subprompt', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.BIGINT(20),
      },
      subprompt_question: {
        type: Sequelize.STRING(500),
        allowNull: false,
      },
      alternate_subprompt_title: {
        type: Sequelize.STRING(500),
        allowNull: true,
      },
      subprompt_image: {
        type: Sequelize.STRING(200),
        allowNull: true,
      },
      parent_prompt_id: {
        type: Sequelize.BIGINT(20),
        allowNull: false,
        references: {
          model: 'prompt',
          key: 'id',
        },
      },
      created_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
      updated_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal(
          'CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP'
        ),
      },
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('subprompt');
  },
};
