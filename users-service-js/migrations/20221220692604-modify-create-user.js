module.exports = {
  up: (queryInterface, Sequelize) => {
    return Promise.all([
      queryInterface.addColumn(
        'user', // table name
        'last_active_time',
        {
          type: Sequelize.DATE,
        }
      ),
    ]);
  },
  down: (queryInterface) => {
    return Promise.all([
      queryInterface.removeColumn('user', 'last_active_time'),
    ]);
  },
};
