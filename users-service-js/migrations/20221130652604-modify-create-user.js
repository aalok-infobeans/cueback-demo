module.exports = {
  up: (queryInterface, Sequelize) => {
    return Promise.all([
      queryInterface.addColumn(
        'user', // table name
        'verification_code',
        {
          type: Sequelize.INTEGER,
        }
      ),
      queryInterface.addColumn(
        'user', // table name
        'is_verification_code_used',
        {
          type: Sequelize.BOOLEAN,
          allowNull: false,
          defaultValue: false,
        }
      ),
    ]);
  },
  down: (queryInterface) => {
    return Promise.all([
      queryInterface.removeColumn('user', 'verification_code'),
      queryInterface.removeColumn('user', 'is_verification_code_used'),
    ]);
  },
};
