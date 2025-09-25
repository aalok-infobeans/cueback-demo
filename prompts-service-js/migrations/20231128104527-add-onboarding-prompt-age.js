module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.addColumn('prompt', 'onboarding_prompt_age', {
      type: Sequelize.INTEGER,
      allowNull: true,
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.removeColumn('prompt', 'onboarding_prompt_age');
  },
};
