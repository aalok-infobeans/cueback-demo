module.exports = {
  up: (queryInterface) => {
    return Promise.all([
      queryInterface.sequelize.query(
        'ALTER TABLE user MODIFY COLUMN password TEXT'
      ),
    ]);
  },
  down: (queryInterface) => {
    return Promise.all([
      queryInterface.sequelize.query(
        'ALTER TABLE user MODIFY COLUMN password VARCHAR(32)'
      ),
    ]);
  },
};
