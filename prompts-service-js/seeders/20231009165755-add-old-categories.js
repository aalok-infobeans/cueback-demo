module.exports = {
  up: async (queryInterface) => {
    await queryInterface.bulkInsert(
      'category',
      [
        { name: 'Adventure', emoji: '&#x1f9d7;' },
        { name: 'Career', emoji: '&#x1f3e2;' },
        { name: 'Career Advice', emoji: '&#x1f4bc;' },
        { name: 'College', emoji: '&#x1f393;' },
        { name: 'Financial Advice', emoji: '&#x1f4b5;' },
        { name: 'Friendship', emoji: '&#x1f46d;' },
        { name: 'General', emoji: '&#x1f4ac;' },
        { name: 'Growing Up', emoji: '&#x1f476;' },
        { name: 'Historical Events', emoji: '&#x1f3db;' },
        { name: 'Life Advice', emoji: '&#x1f474;' },
        { name: 'Life Reflection', emoji: '&#x1f914;' },
        { name: 'Love/Marriage', emoji: '&#x1f470;' },
        { name: 'Recreation', emoji: '&#x1f6b5;' },
        { name: 'Travel', emoji: '&#x1f6eb;' },
        { name: 'Unusual Experiences', emoji: '&#x1f47b;' },
        { name: 'Childhood', emoji: '&#x1f9d2;' },
        { name: 'Family', emoji: '&#x1f3e1;' },
        { name: 'Parents', emoji: '&#x1f930;' },
        { name: 'School', emoji: '&#x1f3eb;' },
        { name: 'Military', emoji: '&#x1f396;' },
        { name: 'Religious', emoji: '&#x1f4ff;' },
      ],
      {}
    );
  },

  down: async (queryInterface) => {
    await queryInterface.bulkDelete('categories', null, {});
  },
};
