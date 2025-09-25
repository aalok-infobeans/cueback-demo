module.exports = {
  up: (queryInterface) => {
    return Promise.all([
      queryInterface.sequelize.query(
        'CREATE INDEX index_memory_share ON memory_share (is_deleted, memory_id, user_id)'
      ),
    ]);
  },
  down: (queryInterface) => {
    return Promise.all([
      queryInterface.sequelize.query(
        'ALTER TABLE memory_share DROP INDEX index_memory_share'
      ),
    ]);
  },
};
