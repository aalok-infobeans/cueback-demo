module.exports = {
  up(queryInterface, Sequelize) {
    return queryInterface.addColumn(
      'user', // table name
      'birth_year',
      {
        type: Sequelize.INTEGER,
        allowNull: true,
      }
    );
  },

  down(queryInterface, Sequelize) {
    return queryInterface.removeColumn('user', 'birth_year');
  },
};
