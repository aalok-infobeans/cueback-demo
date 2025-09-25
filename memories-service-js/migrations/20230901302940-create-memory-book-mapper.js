module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('memory_book_mapper', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.BIGINT(20),
      },

      book_id: {
        allowNull: false,
        type: Sequelize.BIGINT(20),
      },
      memory_id: {
        allowNull: false,
        type: Sequelize.BIGINT(20),
      },
      memory_updated: {
        allowNull: true,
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
    await queryInterface.dropTable('memory_book_mapper');
  },
};
