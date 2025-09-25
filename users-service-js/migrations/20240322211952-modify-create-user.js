module.exports = {
  up: (queryInterface, Sequelize) => {
    return Promise.all([
      queryInterface.addColumn('user', 'is_24hr_no_memory_survey_sent', {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      }),
      queryInterface.addColumn('user', 'is_first_memory_survey_sent', {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      }),
    ]);
  },
  down: (queryInterface) => {
    return Promise.all([
      queryInterface.removeColumn('user', '24hr_no_memory_survey_sent'),
      queryInterface.removeColumn('user', 'first_memory_survey_sent'),
    ]);
  },
};
