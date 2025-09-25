module.exports = {
  up: (queryInterface, Sequelize) => {
    return Promise.all([
      queryInterface.addColumn(
        'user', // table name
        'company',
        {
          type: Sequelize.STRING(100),
        }
      ),
      queryInterface.addColumn(
        'user', // table name
        'company_url',
        {
          type: Sequelize.STRING(100),
        }
      ),
      queryInterface.addColumn(
        'user', // table name
        'writing_achievements_private',
        {
          type: Sequelize.BOOLEAN,
          allowNull: false,
          defaultValue: true,
        }
      ),
      queryInterface.addColumn(
        'user', // table name
        'email_private',
        {
          type: Sequelize.BOOLEAN,
          allowNull: false,
          defaultValue: true,
        }
      ),
      queryInterface.sequelize.query(
        `ALTER TABLE user ADD COLUMN cover_photo JSON NOT NULL DEFAULT ('{"upload":""}')`
      ),
    ]);
  },
  down: (queryInterface) => {
    return Promise.all([
      queryInterface.removeColumn('user', 'company'),
      queryInterface.removeColumn('user', 'company_url'),
      queryInterface.removeColumn('user', 'writing_achievements_private'),
      queryInterface.removeColumn('user', 'email_private'),
      queryInterface.removeColumn('user', 'cover_photo'),
    ]);
  },
};
