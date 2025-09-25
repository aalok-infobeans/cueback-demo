module.exports = {
  up: (queryInterface) => {
    return Promise.all([
      queryInterface.sequelize.query(
        'CREATE INDEX index_memory_collection ON memory_collection (is_deleted, memory_id, collection_id)'
      ),
    ]);
  },
  down: (queryInterface) => {
    return Promise.all([
      queryInterface.sequelize.query(
        'ALTER TABLE memory_collection DROP INDEX index_memory_collection'
      ),
    ]);
  },
};
