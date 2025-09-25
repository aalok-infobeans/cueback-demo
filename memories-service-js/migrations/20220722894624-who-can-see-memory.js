module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('whocansee_memory', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.TINYINT,
      },
      name: {
        allowNull: false,
        type: Sequelize.STRING(100),
        comment:
          '1 => Private, 2 => Select Friends, 3 => All Friends, 4 => Public',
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
    await queryInterface.dropTable('whocansee_memory');
  },
};
