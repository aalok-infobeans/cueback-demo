module.exports = {
  up: (queryInterface) => {
    return Promise.all([
      queryInterface.sequelize.query(
        'CREATE INDEX index_user_in_friend_circle ON user_in_friend_circle (friend_circle_id,user_id)'
      ),
    ]);
  },
  down: (queryInterface) => {
    return Promise.all([
      queryInterface.sequelize.query(
        'ALTER TABLE user_in_friend_circle DROP INDEX index_user_in_friend_circle'
      ),
    ]);
  },
};
