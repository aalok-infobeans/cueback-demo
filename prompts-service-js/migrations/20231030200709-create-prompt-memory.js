module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('prompt_memory', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.BIGINT(20),
      },
      memory_id: {
        allowNull: false,
        type: Sequelize.BIGINT(20),
      },
      prompt_id: {
        type: Sequelize.BIGINT(20),
        onDelete: 'CASCADE',
        allowNull: false,
        references: {
          model: 'prompt',
          key: 'id',
        },
      },
      user_id: {
        allowNull: false,
        type: Sequelize.UUID,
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
    await queryInterface.dropTable('prompt_memory');
  },
};
