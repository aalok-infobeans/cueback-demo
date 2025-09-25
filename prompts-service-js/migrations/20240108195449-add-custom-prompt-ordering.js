module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.addColumn('category', 'custom_order', {
      type: Sequelize.INTEGER,
      allowNull: true,
    });

    const customOrders = {
      'Growing Up': 1,
      Family: 2,
      'Life Reflection': 3,
      Parents: 4,
      Friendship: 5,
      Childhood: 6,
      'Life Advice': 7,
      General: 8,
      'Love/Marriage': 9,
      Career: 10,
      'Unusual Experiences': 11,
      Travel: 12,
      College: 13,
      Recreation: 14,
      School: 15,
      'Historical Events': 16,
      'Career Advice': 17,
      'Financial Advice': 18,
      Military: 19,
      Adventure: 20,
      Religious: 21,
      Reminisce: 22,
      Inspire: 23,
      Reflect: 24,
      Heal: 25,
      Achieve: 26,
      Create: 27,
    };

    const categories = await queryInterface.sequelize.query(
      `SELECT id, name FROM category;`,
      { type: queryInterface.sequelize.QueryTypes.SELECT }
    );

    const updatePromises = categories.map((category) => {
      const customOrder = customOrders[category.name];
      if (customOrder) {
        return queryInterface.sequelize.query(
          `UPDATE category SET custom_order = :customOrder WHERE id = :id`,
          {
            replacements: { customOrder, id: category.id },
            type: queryInterface.sequelize.QueryTypes.UPDATE,
          }
        );
      }
      return null;
    });

    await Promise.all(updatePromises.filter(Boolean));
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.removeColumn('category', 'custom_order');
  },
};
