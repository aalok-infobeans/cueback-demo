module.exports = {
  up: (queryInterface, Sequelize) => {
    // Added new column i.e. config_old
    return Promise.all([
      queryInterface.addColumn('user', 'config_old', {
        type: Sequelize.JSON,
        allowNull: true,
        defaultValue: null,
      }),
    ]);
  },
  down: (queryInterface) => {
    return Promise.all([queryInterface.removeColumn('user', 'config_old')]);
  },
};
