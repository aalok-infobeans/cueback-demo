module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('user_writing_days_memory', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.BIGINT(20),
      },
      camp_id: {
        allowNull: false,
        type: Sequelize.STRING(20),
      },
      user_id: {
        allowNull: false,
        type: Sequelize.UUID,
        references: {
          model: 'user',
          key: 'cognito_uid',
        },
      },

      collection_id: {
        allowNull: false,
        type: Sequelize.BIGINT(20),
      },
      nid: {
        allowNull: false,
        type: Sequelize.INTEGER,
        defaultValue: 0,
      },
      points: {
        allowNull: false,
        type: Sequelize.INTEGER,
        defaultValue: 0,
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
    await queryInterface.dropTable('user_writing_days_memory');
  },
};
