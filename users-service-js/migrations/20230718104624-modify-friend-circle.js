module.exports = {
  up: (queryInterface, Sequelize) => {
    return Promise.all([
      queryInterface.addColumn(
        'friend_circle', // table name
        'old_category_id',
        {
          type: Sequelize.INTEGER,
          allowNull: true,
        }
      ),
    ]);
  },
  down: (queryInterface) => {
    return Promise.all([
      queryInterface.removeColumn('friend_circle', 'old_category_id'),
    ]);
  },
};
