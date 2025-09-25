module.exports = {
  async up(queryInterface) {
    return Promise.all([
      queryInterface.sequelize.query(
        `UPDATE collection SET slug = 'all-memories' WHERE name = 'All memories' and is_system = true;`
      ),
      queryInterface.sequelize.query(
        `UPDATE collection SET slug = 'drafts' WHERE name = 'Drafts' and is_system = true;`
      ),
      queryInterface.sequelize.query(
        `UPDATE collection SET slug = 'published' WHERE name = 'Published'  and is_system = true;`
      ),
      queryInterface.sequelize.query(
        `UPDATE collection SET slug = 'recently-deleted' WHERE name = 'Recently Deleted' and is_system = true;`
      ),
      queryInterface.sequelize.query(
        `UPDATE collection SET slug = 'collaborations' WHERE name = 'Collaborations' and is_system = true;`
      ),
      queryInterface.sequelize.query(
        `UPDATE collection SET slug = 'unsorted' WHERE name = 'Unsorted' and is_system = true;`
      ),
    ]);
  },
};
