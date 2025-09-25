module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('sent_email_history', {
      id: {
        type: Sequelize.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      user_id: {
        type: Sequelize.UUID,
        allowNull: false,
      },
      user_email: {
        type: Sequelize.STRING(50),
        allowNull: false,
      },
      sent_mail_type: {
        type: Sequelize.STRING(50),
        allowNull: false,
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
      },
    });
  },

  down: async (queryInterface) => {
    await queryInterface.dropTable('sent_email_history');
  },
};
