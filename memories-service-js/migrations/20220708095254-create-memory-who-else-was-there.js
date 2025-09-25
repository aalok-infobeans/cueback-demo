module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('memory_who_else_was_there', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.BIGINT(20),
      },
      memory_id: {
        type: Sequelize.BIGINT(20),
        onDelete: 'CASCADE',
        references: {
          model: 'memory',
          key: 'id',
        },
      },
      user_id: {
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
    await queryInterface.dropTable('memory_who_else_was_there');
  },
};
