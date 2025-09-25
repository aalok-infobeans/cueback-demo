module.exports = {
  up: (queryInterface) => {
    return Promise.all([
      queryInterface.sequelize.query(
        'CREATE INDEX index_memory_collaborator ON memory_collaborator (memory_id, user_id, is_deleted)'
      ),
    ]);
  },
  down: (queryInterface) => {
    return Promise.all([
      queryInterface.sequelize.query(
        'ALTER TABLE memory_collaborator DROP INDEX index_memory_collaborator'
      ),
    ]);
  },
};
