module.exports = {
  up: (queryInterface, Sequelize) => {
    return Promise.all([
      queryInterface.addColumn(
        'gift_line_item', // table name
        'price_id',
        {
          type: Sequelize.STRING(100),
          allowNull: true,
        }
      ),
    ]);
  },
  down: (queryInterface) => {
    return Promise.all([
      queryInterface.removeColumn('gift_line_item', 'price_id'),
    ]);
  },
};
