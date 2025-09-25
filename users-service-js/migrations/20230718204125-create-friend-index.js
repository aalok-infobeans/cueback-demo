module.exports = {
  up: (queryInterface) => {
    return Promise.all([
      queryInterface.sequelize.query(
        'CREATE INDEX index_friend ON friend (requester_id,requestee_id,is_approved)'
      ),
    ]);
  },
  down: (queryInterface) => {
    return Promise.all([
      queryInterface.sequelize.query(
        'ALTER TABLE friend DROP INDEX index_friend'
      ),
    ]);
  },
};
