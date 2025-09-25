module.exports = {
  up: (queryInterface, Sequelize) => {
    return Promise.all([
      queryInterface.addColumn(
        'gift', // table name
        'user_id', // column name
        {
          type: Sequelize.UUID,
          allowNull: true,
        }
      ),
    ]);
  },
  down: (queryInterface) => {
    return Promise.all([queryInterface.removeColumn('gift', 'user_id')]);
  },
};
