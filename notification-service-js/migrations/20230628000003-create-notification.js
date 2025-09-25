module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('notification', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.BIGINT(20),
      },
      memory_id: {
        type: Sequelize.BIGINT(20),
        allowNull: true,
      },
      notification_type_id: {
        type: Sequelize.INTEGER,
        onDelete: 'CASCADE',
        references: {
          model: 'notification_type',
          key: 'id',
        },
      },
      from_user_id: {
        type: Sequelize.UUID,
      },
      to_user_id: {
        type: Sequelize.UUID,
      },
      mail_status: {
        type: Sequelize.BOOLEAN,
        defaultValue: false,
      },
      flag_id: {
        type: Sequelize.TINYINT(),
        onDelete: 'CASCADE',
        references: {
          model: 'notification_flag',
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
    await queryInterface.dropTable('notification');
  },
};
