module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('migrate_user_map', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.BIGINT(20),
      },
      old_uid: {
        allowNull: false,
        type: Sequelize.INTEGER,
      },
      new_uid: {
        allowNull: false,
        type: Sequelize.INTEGER,
      },
      cognito_uid: {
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
    await queryInterface.dropTable('migrate_user_map');
  },
};
