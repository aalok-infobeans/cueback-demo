module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.addColumn('prompt', 'is_onboarding_prompt', {
      type: Sequelize.BOOLEAN,
      allowNull: true,
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.removeColumn('prompt', 'is_onboarding_prompt');
  },
};
