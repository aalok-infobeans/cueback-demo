module.exports = {
  up: (queryInterface, Sequelize) => {
    return Promise.all([
      queryInterface.addColumn(
        'friend_circle', // table name
        'is_system',
        {
          type: Sequelize.BOOLEAN,
          allowNull: false,
          defaultValue: false,
        }
      ),
    ]);
  },
  down: (queryInterface) => {
    return Promise.all([queryInterface.removeColumn('user', 'friend_circle')]);
  },
};
