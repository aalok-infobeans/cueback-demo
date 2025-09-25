module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('user_writing_days', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.BIGINT(20),
      },
      camp_id: {
        allowNull: false,
        type: Sequelize.STRING(11),
      },
      user_id: {
        allowNull: false,
        type: Sequelize.UUID,
        references: {
          model: 'user',
          key: 'cognito_uid',
        },
      },
      days: {
        allowNull: false,
        type: Sequelize.BLOB,
      },
      charity_id: {
        allowNull: false,
        type: Sequelize.INTEGER,
        defaultValue: 0,
      },
      status: {
        allowNull: false,
        type: Sequelize.TINYINT,
      },
      popup_completed: {
        allowNull: false,
        type: Sequelize.BLOB,
      },
      comment_track: {
        allowNull: false,
        type: Sequelize.BLOB('long'),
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
    await queryInterface.dropTable('user_writing_days');
  },
};
