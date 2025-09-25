module.exports = {
  up: (queryInterface, Sequelize) => {
    return Promise.all([
      queryInterface.addColumn(
        'user', // table name
        'bio',
        {
          type: Sequelize.TEXT,
          allowNull: true,
        }
      ),
      queryInterface.sequelize.query(
        `ALTER TABLE user ADD COLUMN profile_picture JSON NOT NULL DEFAULT ('{"upload":"","google":"","apple":""}')`
      ),
    ]);
  },
  down: (queryInterface) => {
    return Promise.all([
      queryInterface.sequelize.query(
        queryInterface.removeColumn('user', 'bio')
      ),
      queryInterface.sequelize.query(
        queryInterface.removeColumn('user', 'profile_picture')
      ),
    ]);
  },
};
