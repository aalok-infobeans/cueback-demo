module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('chat', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.BIGINT(20),
      },
      nid: {
        allowNull: false,
        type: Sequelize.BIGINT(20),
      },
      sender: {
        type: Sequelize.UUID,
        allowNull: false,
      },
      receiver: {
        type: Sequelize.UUID,
        allowNull: false,
      },
      message: {
        type: Sequelize.STRING(1000),
        allowNull: false,
      },
      type: {
        type: Sequelize.TINYINT,
        allowNull: false,
      },
      seen: {
        type: Sequelize.TINYINT,
        allowNull: false,
      },
      old_nid: {
        allowNull: false,
        type: Sequelize.BIGINT(20),
      },
      old_chat_id: {
        allowNull: false,
        type: Sequelize.BIGINT(20),
      },
      created: {
        allowNull: false,
        type: Sequelize.DATE,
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
    await queryInterface.dropTable('chat');
  },
};
