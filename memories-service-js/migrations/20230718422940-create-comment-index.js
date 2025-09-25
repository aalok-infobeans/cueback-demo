module.exports = {
  up: (queryInterface) => {
    return Promise.all([
      queryInterface.sequelize.query(
        'CREATE INDEX index_comment ON comment (memory_id, is_deleted)'
      ),
    ]);
  },
  down: (queryInterface) => {
    return Promise.all([
      queryInterface.sequelize.query(
        'ALTER TABLE comment DROP INDEX index_comment'
      ),
    ]);
  },
};
