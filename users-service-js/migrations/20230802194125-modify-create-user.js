module.exports = {
  up: (queryInterface) => {
    return Promise.all([
      queryInterface.sequelize.query(
        'ALTER TABLE user CHANGE COLUMN `primary_email` `primary_email` VARCHAR(100)'
      ),
    ]);
  },
  down: (queryInterface) => {
    return Promise.all([
      queryInterface.sequelize.query(
        'ALTER TABLE user CHANGE COLUMN `primary_email` `primary_email` VARCHAR(50)'
      ),
    ]);
  },
};
