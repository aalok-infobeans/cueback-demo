module.exports = {
  async up(queryInterface) {
    /**
     * Add seed commands here.
     */

    await queryInterface.bulkInsert(
      'category',
      [
        {
          name: 'Reminisce',
          emoji: '&#x1FA81;',
        },
        {
          name: 'Inspire',
          emoji: '&#x1F4A1;',
        },
        {
          name: 'Reflect',
          emoji: '&#x1F4AD;',
        },
        {
          name: 'Heal',
          emoji: '&#x1FA79;',
        },
        {
          name: 'Achieve',
          emoji: '&#x1F3AF;',
        },
        {
          name: 'Create',
          emoji: '&#x1F4DD;',
        },
      ],
      {}
    );
  },

  async down(queryInterface) {
    /**
     * Add commands to revert seed here.
     */
    await queryInterface.bulkDelete('category', null, {});
  },
};
