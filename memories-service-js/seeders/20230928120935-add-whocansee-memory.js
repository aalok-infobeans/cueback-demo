module.exports = {
  async up(queryInterface) {
    /**
     * Add seed commands here.
     */

    await queryInterface.bulkInsert(
      'whocansee_memory',
      [
        {
          name: 'Collection Members',
        },
      ],
      {}
    );
  },
};
