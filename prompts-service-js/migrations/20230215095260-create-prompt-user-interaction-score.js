module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('prompt_user_interaction_score', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.BIGINT(20),
      },
      user_id: {
        type: Sequelize.UUID,
      },
      prompt_id: {
        type: Sequelize.BIGINT(20),
      },
      score: {
        type: Sequelize.DECIMAL(5, 2),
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
    await queryInterface.addIndex(
      'prompt_user_interaction_score',
      ['user_id', 'prompt_id'],
      {
        name: 'UserPromtIndex',
        type: 'UNIQUE',
      }
    );
  },
  async down(queryInterface) {
    await queryInterface.removeIndex(
      'prompt_user_interaction_score',
      'UserPromtIndex'
    );
    await queryInterface.dropTable('prompt_user_interaction_score');
  },
};
