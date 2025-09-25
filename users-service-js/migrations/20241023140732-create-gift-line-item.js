module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('gift_line_item', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.BIGINT(20),
      },
      amount: {
        type: Sequelize.BIGINT(32),
        allowNull: false,
      },
      quantity: {
        type: Sequelize.BIGINT(32),
        allowNull: true,
      },
      reference: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },
      tax_code: {
        type: Sequelize.STRING(255),
        allowNull: true,
        defaultValue: 'txcd_99999999',
      },
      gift_id: {
        type: Sequelize.BIGINT(32),
        allowNull: false,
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
    await queryInterface.dropTable('gift_line_item');
  },
};
