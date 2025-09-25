module.exports = {
  async up(queryInterface) {
    /**
     * Add seed commands here.
     */

    await queryInterface.bulkInsert(
      'collection',
      [
        {
          name: 'All memories',
          is_default: false,
          is_system: true,
          is_pinned: true,
          user_id: 'e6e6697f-6269-46c3-8c6f-d3f995669b6d',
        },
        {
          name: 'Drafts',
          is_default: false,
          is_system: true,
          is_pinned: true,
          user_id: 'e6e6697f-6269-46c3-8c6f-d3f995669b6d',
        },
        {
          name: 'Published',
          is_default: false,
          is_system: true,
          is_pinned: true,
          user_id: 'e6e6697f-6269-46c3-8c6f-d3f995669b6d',
        },
        {
          name: 'Collaborations',
          is_default: false,
          is_system: true,
          is_pinned: true,
          user_id: 'e6e6697f-6269-46c3-8c6f-d3f995669b6d',
        },
        {
          name: 'Recently Deleted',
          is_default: false,
          is_system: true,
          is_pinned: true,
          user_id: 'e6e6697f-6269-46c3-8c6f-d3f995669b6d',
        },
        {
          name: 'My Collection',
          is_default: true,
          is_system: false,
          user_id: 'e6e6697f-6269-46c3-8c6f-d3f995669b6d',
        },
        {
          name: 'Friendships',
          is_default: true,
          is_system: false,
          user_id: 'e6e6697f-6269-46c3-8c6f-d3f995669b6d',
        },
        {
          name: 'Family Memories',
          is_default: true,
          is_system: false,
          user_id: 'e6e6697f-6269-46c3-8c6f-d3f995669b6d',
        },
        {
          name: 'Traveling and Adventure',
          is_default: true,
          is_system: false,
          user_id: 'e6e6697f-6269-46c3-8c6f-d3f995669b6d',
        },
        {
          name: 'Challenges and Accomplishments',
          is_default: true,
          is_system: false,
          user_id: 'e6e6697f-6269-46c3-8c6f-d3f995669b6d',
        },
        {
          name: 'Career Paths',
          is_default: true,
          is_system: false,
          user_id: 'e6e6697f-6269-46c3-8c6f-d3f995669b6d',
        },
        {
          name: 'Reflections and Lessons Learned',
          is_default: true,
          is_system: false,
          user_id: 'e6e6697f-6269-46c3-8c6f-d3f995669b6d',
        },
        {
          name: 'Gratitude and Appreciation',
          is_default: true,
          is_system: false,
          user_id: 'e6e6697f-6269-46c3-8c6f-d3f995669b6d',
        },
        {
          name: 'Looking to the Future',
          is_default: true,
          is_system: false,
          user_id: 'e6e6697f-6269-46c3-8c6f-d3f995669b6d',
        },
        {
          name: 'Cherished Memories',
          is_default: true,
          is_system: false,
          user_id: 'e6e6697f-6269-46c3-8c6f-d3f995669b6d',
        },
        {
          name: 'Embracing the Present Moment',
          is_default: true,
          is_system: false,
          user_id: 'e6e6697f-6269-46c3-8c6f-d3f995669b6d',
        },
        {
          name: 'Coming of Age',
          is_default: true,
          is_system: false,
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
