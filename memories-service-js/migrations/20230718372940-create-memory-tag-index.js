module.exports = {
  up: (queryInterface) => {
    return Promise.all([
      queryInterface.sequelize.query(
        'CREATE INDEX index_memory_tag ON memory_tag (tag,memory_id)'
      ),
    ]);
  },
  down: (queryInterface) => {
    return Promise.all([
      queryInterface.sequelize.query(
        'ALTER TABLE memory_tag DROP INDEX index_memory_tag'
      ),
    ]);
  },
};
