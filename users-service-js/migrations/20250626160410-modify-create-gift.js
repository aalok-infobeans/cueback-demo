module.exports = {
  up: (queryInterface, Sequelize) => {
    return Promise.all([
      queryInterface.addColumn(
        'gift', // table name
        'is_wr_updated', // column name
        {
          type: Sequelize.BOOLEAN,
          defaultValue: false,
        }
      ),
    ]);
  },
  down: (queryInterface) => {
    return Promise.all([queryInterface.removeColumn('gift', 'is_wr_updated')]);
  },
};
