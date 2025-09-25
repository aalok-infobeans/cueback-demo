module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.renameColumn('prompt', 'from_year', 'age_lower_bound');
    await queryInterface.renameColumn('prompt', 'to_year', 'age_upper_bound');
  },

  async down(queryInterface, Sequelize) {
    // rever renames
    await queryInterface.renameColumn('prompt', 'age_lower_bound', 'from_year');
    await queryInterface.renameColumn('prompt', 'age_upper_bound', 'to_year');
  },
};
