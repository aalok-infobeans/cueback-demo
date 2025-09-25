module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('prompt_category', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.BIGINT(20),
      },
      prompt_id: {
        type: Sequelize.BIGINT(20),
        onDelete: 'CASCADE',
        references: {
          model: 'prompt',
          key: 'id',
        },
      },
      category_id: {
        type: Sequelize.TINYINT,
        onDelete: 'CASCADE',
        references: {
          model: 'category',
          key: 'id',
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
    await queryInterface.dropTable('prompt_category');
  },
};
