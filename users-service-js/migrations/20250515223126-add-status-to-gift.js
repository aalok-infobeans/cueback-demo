/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up: async (queryInterface, Sequelize) => {
    return queryInterface.addColumn('gift', 'status', {
      type: Sequelize.TINYINT,
      allowNull: false,
      defaultValue: 1,
    });
  },

  down: async (queryInterface, Sequelize) => {
    return queryInterface.removeColumn('gift', 'status');
  },
};
