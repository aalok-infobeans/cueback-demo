/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.addColumn('media', 'processing_failed_reason', {
      type: Sequelize.TEXT,
      allowNull: true,
      comment:
        'Stores error message or failure reason if media processing fails',
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.removeColumn('media', 'processing_failed_reason');
  },
};
