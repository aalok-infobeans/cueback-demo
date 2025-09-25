module.exports = {
  async up(queryInterface, Sequelize) {
    // adding two boolean columns, isBook and isBookOrdered
    return Promise.all([
      queryInterface.addColumn('collection', 'is_book', {
        type: Sequelize.BOOLEAN,
        defaultValue: false,
      }),
      queryInterface.addColumn('collection', 'is_book_ordered', {
        type: Sequelize.BOOLEAN,
        defaultValue: false,
      }),
    ]);
  },

  async down(queryInterface, Sequelize) {
    return Promise.all([
      queryInterface.removeColumn('collection', 'is_book'),
      queryInterface.removeColumn('collection', 'is_book_ordered'),
    ]);
  },
};
