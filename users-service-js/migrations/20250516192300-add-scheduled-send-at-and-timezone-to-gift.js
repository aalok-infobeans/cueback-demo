/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.addColumn('gift', 'scheduled_send_at', {
      type: Sequelize.DATE,
      allowNull: true,
      comment: 'UTC datetime when the gift should be sent',
    });

    await queryInterface.addColumn('gift', 'timezone', {
      type: Sequelize.STRING(100),
      allowNull: true,
      comment: 'IANA timezone string like "Asia/Kolkata"',
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.removeColumn('gift', 'scheduled_send_at');
    await queryInterface.removeColumn('gift', 'timezone');
  },
};
