module.exports = {
  up: (queryInterface, Sequelize) => {
    return Promise.all([
      queryInterface.addColumn('notification', 'comment_id', {
        type: Sequelize.INTEGER,
      }),
      queryInterface.addColumn('notification', 'reply_id', {
        type: Sequelize.INTEGER,
      }),
      queryInterface.addColumn('notification', 'data', {
        type: Sequelize.JSON,
      }),
    ]);
  },

  down: (queryInterface, Sequelize) => {
    return Promise.all([
      queryInterface.removeColumn('notification', 'comment_id'),
      queryInterface.removeColumn('notification', 'reply_id'),
      queryInterface.removeColumn('notification', 'data'),
    ]);
  },
};
