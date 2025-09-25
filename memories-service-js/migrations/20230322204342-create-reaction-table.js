module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('reaction', {
      id: {
        type: Sequelize.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      comment_id: {
        type: Sequelize.BIGINT,
        allowNull: true,
        references: {
          model: 'comment',
          key: 'id',
        },
      },
      reply_id: {
        type: Sequelize.BIGINT,
        allowNull: true,
        references: {
          model: 'reply',
          key: 'id',
        },
      },
      memory_id: {
        type: Sequelize.BIGINT,
        allowNull: true,
        references: {
          model: 'memory',
          key: 'id',
        },
      },
      user_id: {
        type: Sequelize.UUID,
        allowNull: false,
      },
      reaction_type: {
        type: Sequelize.STRING(50),
        allowNull: false,
      },
      reaction_emoji: {
        type: Sequelize.STRING(255),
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
    await queryInterface.dropTable('reaction');
  },
};
