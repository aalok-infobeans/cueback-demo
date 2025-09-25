module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('self_purchase_line_item', {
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
      self_purchase_id: {
        type: Sequelize.BIGINT(32),
        allowNull: false,
      },
      price_id: {
        type: Sequelize.STRING(100),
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
    await queryInterface.dropTable('self_purchase_line_item');
  },
};
