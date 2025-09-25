module.exports = {
  async up(queryInterface) {
    /**
     * Add seed commands here.
     */

    await queryInterface.bulkInsert(
      'subscription',
      [
        {
          name: 'system_email',
        },
        {
          name: 'prompt_of_the_week',
        },
        {
          name: 're_engage',
        },
      ],
      {}
    );
  },

  async down(queryInterface) {
    /**
     * Add commands to revert seed here.
     */
    await queryInterface.bulkDelete('subscription', null, {});
  },
};
