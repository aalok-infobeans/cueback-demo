module.exports = {
  up: (queryInterface) => {
    return Promise.all([
      queryInterface.sequelize.query(
        'CREATE INDEX index_memory_who_else_was_there ON memory_who_else_was_there (memory_id, user_id)'
      ),
    ]);
  },
  down: (queryInterface) => {
    return Promise.all([
      queryInterface.sequelize.query(
        'ALTER TABLE memory_who_else_was_there DROP INDEX index_memory_who_else_was_there'
      ),
    ]);
  },
};
