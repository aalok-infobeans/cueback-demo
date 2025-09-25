module.exports = {
  up: (queryInterface, Sequelize) => {
    return queryInterface.bulkInsert('notification_type', [
      {
        id: 1,
        title: 'FriendRequestReceived',
        status: true,
        template:
          'Wants to be friends with you to share memories with one another. Only accept friend requests from people you know.',
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: 2,
        title: 'FriendRequestAccepted',
        status: true,
        template:
          'Accepted your friend request! You can now begin sharing memories with one another.',
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: 3,
        title: 'FriendRequestReceivedAndDeclined',
        status: true,
        template:
          'Wants to be friends with you to share memories with one another. Only accept friend requests from people you know.',
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: 4,
        title: 'FriendRequestReceivedAndApproved',
        status: true,
        template:
          'Wants to be friends with you to share memories with one another. Only accept friend requests from people you know.',
        created_at: new Date(),
        updated_at: new Date(),
      },
    ]);
  },

  down: (queryInterface, Sequelize) => {},
};
