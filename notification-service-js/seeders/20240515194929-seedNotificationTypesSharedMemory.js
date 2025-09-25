module.exports = {
  up: (queryInterface, Sequelize) => {
    return queryInterface.bulkInsert('notification_type', [
      {
        id: 9,
        title: 'MemorySharedWithUser',
        status: true,
        template: 'shared “{memory_title}” with you. Take a look!',
        created_at: new Date(),
        updated_at: new Date(),
      },
    ]);
  },

  down: (queryInterface, Sequelize) => {},
};
