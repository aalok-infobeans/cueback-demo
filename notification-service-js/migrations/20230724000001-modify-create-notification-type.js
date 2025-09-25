module.exports = {
  async up(queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     */
    return Promise.all([
      queryInterface.addColumn(
        'notification_type', // table name
        'group_id',
        {
          type: Sequelize.INTEGER,
        }
      ),
      queryInterface.addColumn(
        'notification_type', // table name
        'group_name',
        {
          type: Sequelize.STRING(255),
        }
      ),
    ]);
  },

  async down(queryInterface) {
    /**
     * Add reverting commands here.
     */
    return Promise.all([
      queryInterface.removeColumn('notification_type', 'group_id'),
      queryInterface.removeColumn('notification_type', 'group_name'),
    ]);
  },
};
