module.exports = {
  up: (queryInterface, Sequelize) => {
    return Promise.all([
      queryInterface.addColumn(
        'user_in_friend_circle', // table name
        'old_user_category_id',
        {
          type: Sequelize.INTEGER,
          allowNull: true,
        }
      ),
    ]);
  },
  down: (queryInterface) => {
    return Promise.all([
      queryInterface.removeColumn(
        'user_in_friend_circle',
        'old_user_category_id'
      ),
    ]);
  },
};
