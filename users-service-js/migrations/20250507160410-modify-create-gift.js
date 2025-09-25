module.exports = {
  up: (queryInterface, Sequelize) => {
    return Promise.all([
      queryInterface.addColumn(
        'gift', // table name
        'email_sent_at', // column name
        {
          type: Sequelize.DATE,
          allowNull: true,
        }
      ),
    ]);
  },
  down: (queryInterface) => {
    return Promise.all([queryInterface.removeColumn('gift', 'email_sent_at')]);
  },
};
