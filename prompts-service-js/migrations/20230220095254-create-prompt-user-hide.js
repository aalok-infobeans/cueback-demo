module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('prompt_user_hide', {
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
      hidden_by: {
        type: Sequelize.TINYINT,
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
    await queryInterface.dropTable('prompt_user_hide');
  },
};
