module.exports = {
  up: (queryInterface, Sequelize) => {
    return queryInterface.bulkInsert('notification_type', [
      {
        id: 5,
        title: 'CommentOnMemoryAuthor',
        status: true,
        template:
          'Left a comment on <strong>{memory_title}: “{comment_text}”</strong>',
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: 6,
        title: 'ReplyOnCommentAuthor',
        status: true,
        template:
          'Left a reply to your comment on <strong>{memory_title}: “{reply_text}”</strong>',
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: 7,
        title: 'ReplyOnCommentMemoryAuthor',
        status: true,
        template:
          'Left a reply to a comment on your memory <strong>{memory_title}: “{reply_text}”</strong>',
        created_at: new Date(),
        updated_at: new Date(),
      },
    ]);
  },

  down: (queryInterface, Sequelize) => {},
};
