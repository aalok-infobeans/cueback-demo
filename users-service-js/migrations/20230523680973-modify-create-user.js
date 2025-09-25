module.exports = {
  up: (queryInterface, Sequelize) => {
    return Promise.all([
      queryInterface.addColumn(
        'user', // table name
        'referred_by',
        {
          type: Sequelize.UUID,
        }
      ),
    ]);
  },
  down: (queryInterface) => {
    return Promise.all([queryInterface.removeColumn('user', 'referred_by')]);
  },
};
