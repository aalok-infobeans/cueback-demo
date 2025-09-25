module.exports = {
  up: (queryInterface, Sequelize) => {
    return Promise.all([
      queryInterface.addColumn(
        'user', // table name
        'provider_name',
        {
          type: Sequelize.STRING(50),
        }
      ),
    ]);
  },
  down: (queryInterface) => {
    return Promise.all([queryInterface.removeColumn('user', 'provider_name')]);
  },
};
