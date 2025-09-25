module.exports = {
  async up(queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     */
    return Promise.all([
      queryInterface.addColumn(
        'memory', // table name
        'old_cue_nid',
        {
          type: Sequelize.STRING(50),
          allowNull: true,
        }
      ),
    ]);
  },

  async down(queryInterface) {
    /**
     * Add reverting commands here.
     */
    return Promise.all([queryInterface.removeColumn('memory', 'old_cue_nid')]);
  },
};
