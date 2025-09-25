module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('alumni_notification_record', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.BIGINT(20),
      },
      from_uid: {
        type: Sequelize.UUID,
        allowNull: false,
      },
      to_uid: {
        type: Sequelize.UUID,
        allowNull: false,
      },
      from_name: {
        type: Sequelize.STRING(255),
        allowNull: false,
      },
      notification_type: {
        type: Sequelize.STRING(255),
        allowNull: false,
      },
      notification_message: {
        type: Sequelize.TEXT,
        allowNull: false,
      },
      seen: {
        type: Sequelize.TINYINT,
        allowNull: false,
      },
      old_id: {
        allowNull: false,
        type: Sequelize.BIGINT(20),
      },
      seen_on: {
        type: Sequelize.DATE,
      },
      created_on: {
        allowNull: true,
        type: Sequelize.DATE,
        defaultValue: null,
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
    await queryInterface.dropTable('alumni_notification_record');
  },
};
