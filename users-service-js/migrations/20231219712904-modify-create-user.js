module.exports = {
  up: (queryInterface, Sequelize) => {
    return Promise.all([
      queryInterface.addColumn(
        'user_in_friend_circle', // table name
        'frient_circle_owner_id',
        {
          type: Sequelize.UUID,
          allowNull: false,
          unique: true,
        }
      ),
    ]);
  },
  down: (queryInterface) => {
    return Promise.all([
      queryInterface.removeColumn(
        'user_in_friend_circle',
        'frient_circle_owner_id'
      ),
    ]);
  },
};
