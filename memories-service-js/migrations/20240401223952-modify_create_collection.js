module.exports = {
  async up(queryInterface, Sequelize) {
    // adding two boolean columns, isBook and isBookOrdered
    return Promise.all([
      queryInterface.addColumn('collection', 'slug', {
        type: Sequelize.STRING(50),
        allowNull: true,
        unique: true,
      }),
    ]);
  },

  async down(queryInterface, Sequelize) {
    return Promise.all([queryInterface.removeColumn('collection', 'slug')]);
  },
};
