module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('memory_book', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.BIGINT(20),
      },
      title: {
        type: Sequelize.STRING(255),
        allowNull: false,
        defaultValue: '',
      },
      user_id: {
        allowNull: false,
        type: Sequelize.UUID,
      },
      status: {
        allowNull: false,
        type: Sequelize.BOOLEAN,
        defaultValue: 1,
      },
      book_status: {
        allowNull: false,
        type: Sequelize.BOOLEAN,
        defaultValue: 1,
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
    await queryInterface.dropTable('memory_book');
  },
};
