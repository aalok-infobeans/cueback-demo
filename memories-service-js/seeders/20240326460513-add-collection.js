module.exports = {
  async up(queryInterface) {
    /**
     * Add seed commands here.
     */

    await queryInterface.bulkInsert(
      'collection',
      [
        {
          name: 'Unsorted',
          is_default: false,
          is_system: true,
          is_pinned: true,
          user_id: 'e6e6697f-6269-46c3-8c6f-d3f995669b6d',
        },
      ],
      {}
    );
  },

  async down(queryInterface) {
    /**
     * Add commands to revert seed here.
     */
    await queryInterface.bulkDelete('collection', null, {});
  },
};
