module.exports = {
  async up(queryInterface) {
    /**
     * Add seed commands here.
     */

    await queryInterface.bulkInsert(
      'user_status',
      [
        {
          name: 'InActive',
        },
        {
          name: 'Active',
        },
        {
          name: 'Approved',
        },
        {
          name: 'Denied',
        },
      ],
      {}
    );
  },

  async down(queryInterface) {
    /**
     * Add commands to revert seed here.
     */
    await queryInterface.bulkDelete('user_status', null, {});
  },
};
