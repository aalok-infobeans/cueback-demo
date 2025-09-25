module.exports = {
  up: (queryInterface, Sequelize) => {
    return Promise.all([
      queryInterface.addColumn(
        'user', // table name
        'city',
        {
          type: Sequelize.STRING(50),
        }
      ),
    ]);
  },
  down: (queryInterface) => {
    return Promise.all([queryInterface.removeColumn('user', 'city')]);
  },
};
