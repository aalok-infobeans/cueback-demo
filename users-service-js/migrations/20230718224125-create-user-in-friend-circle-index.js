module.exports = {
  up: (queryInterface) => {
    return Promise.all([
      queryInterface.sequelize.query(
        'CREATE INDEX index_friend_circle ON friend_circle (creator)'
      ),
    ]);
  },
  down: (queryInterface) => {
    return Promise.all([
      queryInterface.sequelize.query(
        'ALTER TABLE friend_circle DROP INDEX index_friend_circle'
      ),
    ]);
  },
};
