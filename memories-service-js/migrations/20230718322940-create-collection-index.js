module.exports = {
  up: (queryInterface) => {
    return Promise.all([
      queryInterface.sequelize.query(
        'CREATE INDEX index_collection ON collection (user_id,name,is_system, is_pinned, is_deleted)'
      ),
    ]);
  },
  down: (queryInterface) => {
    return Promise.all([
      queryInterface.sequelize.query(
        'ALTER TABLE collection DROP INDEX index_collection'
      ),
    ]);
  },
};
