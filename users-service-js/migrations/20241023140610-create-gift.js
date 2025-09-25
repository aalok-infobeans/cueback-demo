module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('gift', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.BIGINT(32),
      },
      recipient_email: {
        type: Sequelize.STRING(50),
        allowNull: true,
      },
      recipient_phone: {
        type: Sequelize.STRING(50),
        allowNull: true,
      },
      message: {
        type: Sequelize.STRING(50),
        allowNull: true,
      },
      recipient_name: {
        type: Sequelize.STRING(50),
        allowNull: true,
      },
      sender_email: {
        type: Sequelize.STRING(50),
        allowNull: true,
      },
      sender_name: {
        type: Sequelize.STRING(50),
        allowNull: true,
      },
      code: {
        type: Sequelize.BIGINT(32),
        allowNull: true,
      },
      book_title: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },
      dedication: {
        type: Sequelize.STRING(50),
        allowNull: true,
      },
      user_id: {
        type: Sequelize.UUID,
        allowNull: true,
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
    await queryInterface.dropTable('gift');
  },
};
