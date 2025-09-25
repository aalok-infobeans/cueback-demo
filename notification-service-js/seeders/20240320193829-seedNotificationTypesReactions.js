module.exports = {
  up: (queryInterface, Sequelize) => {
    return queryInterface.bulkInsert('notification_type', [
      {
        id: 8,
        title: 'ReactionOnMemoryAuthor',
        status: true,
        template: 'Left a {reaction} on your memory {memory_title}',
        created_at: new Date(),
        updated_at: new Date(),
      },
    ]);
  },

  down: (queryInterface, Sequelize) => {},
};
