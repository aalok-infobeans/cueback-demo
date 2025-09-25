module.exports = {
  up: (queryInterface) => {
    return Promise.all([
      queryInterface.sequelize.query(
        'CREATE INDEX index_reaction ON reaction (memory_id, comment_id, reply_id)'
      ),
    ]);
  },
  down: (queryInterface) => {
    return Promise.all([
      queryInterface.sequelize.query(
        'ALTER TABLE reaction DROP INDEX index_reaction'
      ),
    ]);
  },
};
