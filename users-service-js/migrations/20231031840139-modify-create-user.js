module.exports = {
  up: (queryInterface, Sequelize) => {
    return Promise.all([
      queryInterface.addColumn(
        'user', // table name
        'identity_provider_user_id',
        {
          type: Sequelize.STRING(50),
        }
      ),
    ]);
  },
  down: (queryInterface) => {
    return Promise.all([
      queryInterface.removeColumn('user', 'identity_provider_user_id'),
    ]);
  },
};
