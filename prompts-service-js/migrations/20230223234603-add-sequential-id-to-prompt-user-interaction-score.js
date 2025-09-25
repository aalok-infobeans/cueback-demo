module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.addColumn(
      'prompt_user_interaction_score',
      'sequential_id',
      {
        type: Sequelize.BIGINT,
        allowNull: false,
      }
    );
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.removeColumn(
      'prompt_user_interaction_score',
      'sequential_id'
    );
  },
};
