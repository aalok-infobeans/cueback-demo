module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('migrate_media_map', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.BIGINT(20),
      },
      old_fid: {
        allowNull: false,
        type: Sequelize.INTEGER,
      },
      new_id: {
        allowNull: false,
        type: Sequelize.BIGINT(20),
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
    await queryInterface.dropTable('migrate_media_map');
  },
};
