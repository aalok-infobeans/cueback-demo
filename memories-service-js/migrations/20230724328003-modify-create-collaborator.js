module.exports = {
  async up(queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     */
    return Promise.all([
      queryInterface.addColumn(
        'memory_collaborator', // table name
        'join_status',
        {
          type: Sequelize.TEXT,
        }
      ),
      queryInterface.addColumn(
        'memory_collaborator', // table name
        'unjoined_members',
        {
          type: Sequelize.TEXT,
        }
      ),
      queryInterface.addColumn(
        'memory_collaborator', // table name
        'authorid',
        {
          type: Sequelize.STRING(30),
        }
      ),
      queryInterface.addColumn(
        'memory_collaborator', // table name
        'system_reminder',
        {
          type: Sequelize.TINYINT,
        }
      ),
      queryInterface.addColumn(
        'memory_collaborator', // table name
        'type',
        {
          type: Sequelize.TINYINT,
        }
      ),
      queryInterface.addColumn(
        'memory_collaborator', // table name
        'type_id',
        {
          type: Sequelize.STRING(50),
        }
      ),
    ]);
  },

  async down(queryInterface) {
    /**
     * Add reverting commands here.
     */
    return Promise.all([
      queryInterface.removeColumn('memory_collaborator', 'join_status'),
      queryInterface.removeColumn('memory_collaborator', 'unjoined_members'),
      queryInterface.removeColumn('memory_collaborator', 'authorid'),
      queryInterface.removeColumn('memory_collaborator', 'system_reminder'),
      queryInterface.removeColumn('memory_collaborator', 'type'),
      queryInterface.removeColumn('memory_collaborator', 'type_id'),
    ]);
  },
};
