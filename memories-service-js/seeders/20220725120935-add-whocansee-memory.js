module.exports = {
  async up(queryInterface) {
    /**
     * Add seed commands here.
     */

    await queryInterface.bulkInsert(
      'whocansee_memory',
      [
        {
          name: 'Private',
        },
        {
          name: 'Select Friends',
        },
        {
          name: 'All Friends',
        },
        {
          name: 'Public',
        },
      ],
      {}
    );
  },

  async down(queryInterface) {
    /**
     * Add commands to revert seed here.
     */
    await queryInterface.bulkDelete('whocansee_memory', null, {});
  },
};
