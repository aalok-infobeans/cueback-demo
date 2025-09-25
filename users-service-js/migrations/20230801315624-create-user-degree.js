module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('user_degree', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.BIGINT(20),
      },
      user_id: {
        allowNull: false,
        type: Sequelize.UUID,
        references: {
          model: 'user',
          key: 'cognito_uid',
        },
      },
      degree_id: {
        type: Sequelize.BIGINT(20),
        references: {
          model: 'degree',
          key: 'id',
        },
      },
      start_year: {
        type: Sequelize.INTEGER,
      },
      end_year: {
        type: Sequelize.INTEGER,
      },
      major_id: {
        type: Sequelize.INTEGER,
      },
      minor_id: {
        type: Sequelize.INTEGER,
      },
      degree_type: {
        type: Sequelize.STRING(50),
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
    await queryInterface.dropTable('user_degree');
  },
};
