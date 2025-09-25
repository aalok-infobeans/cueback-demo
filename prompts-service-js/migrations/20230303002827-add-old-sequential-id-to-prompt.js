module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.addColumn('prompt', 'old_sequential_id', {
      type: Sequelize.STRING,
      allowNull: true,
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.removeColumn('prompt', 'old_sequential_id');
  },
};
