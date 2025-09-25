module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('user_in_friend_circle', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.BIGINT(20),
      },
      friend_circle_id: {
        allowNull: false,
        type: Sequelize.BIGINT(20),
        onDelete: 'CASCADE',
        references: {
          model: 'friend_circle',
          key: 'id',
        },
      },
      user_id: {
        allowNull: false,
        type: Sequelize.UUID,
        onDelete: 'CASCADE',
        references: {
          model: 'user',
          key: 'cognito_uid',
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
    await queryInterface.dropTable('user_in_friend_circle');
  },
};
