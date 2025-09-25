module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('user_email_subscribe', {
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
      subscription_id: {
        type: Sequelize.BIGINT(20),
        references: {
          model: 'subscription',
          key: 'id',
        },
      },
      is_subscribed: {
        type: Sequelize.ENUM,
        values: ['yes', 'no'],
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
    await queryInterface.dropTable('user_email_subscribe');
  },
};
