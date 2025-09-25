module.exports = {
  async up(queryInterface) {
    /**
     * Add seed commands here.
     */

    await queryInterface.bulkInsert(
      'role',
      [
        {
          name: 'Alumni',
        },
        {
          name: 'Superadmin',
        },
        {
          name: 'Supervisor',
        },
      ],
      {}
    );
  },

  async down(queryInterface) {
    /**
     * Add commands to revert seed here.
     */
    await queryInterface.bulkDelete('role', null, {});
  },
};
