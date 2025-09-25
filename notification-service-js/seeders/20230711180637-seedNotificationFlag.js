module.exports = {
  up: (queryInterface, Sequelize) => {
    return queryInterface.bulkInsert('notification_flag', [
      {
        id: 1,
        title: 'Unsent',
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: 2,
        title: 'Sent',
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: 3,
        title: 'Delivered',
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: 4,
        title: 'Read',
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: 5,
        title: 'Deleted',
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: 6,
        title: 'FailedToSend',
        created_at: new Date(),
        updated_at: new Date(),
      },
    ]);
  },

  down: (queryInterface, Sequelize) => {
    /*
      Add reverting commands here.
      Return a promise to correctly handle asynchronicity.

      Example:
      return queryInterface.bulkDelete('People', null, {});
    */
  },
};
