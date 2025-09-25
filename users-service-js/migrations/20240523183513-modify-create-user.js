module.exports = {
  up: (queryInterface, Sequelize) => {
    return Promise.all([
      queryInterface.addColumn('user', 'verified_at', {
        type: Sequelize.DATE,
        allowNull: true,
        defaultValue: null,
      }),
    ]);
  },
  down: (queryInterface) => {
    return Promise.all([queryInterface.removeColumn('user', 'verified_at')]);
  },
};
