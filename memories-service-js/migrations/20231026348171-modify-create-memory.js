module.exports = {
  up: (queryInterface) => {
    return Promise.all([
      queryInterface.sequelize.query(
        'ALTER TABLE memory MODIFY COLUMN  description LONGTEXT'
      ),
      queryInterface.sequelize.query(
        'ALTER TABLE memory MODIFY COLUMN  default_description LONGTEXT'
      ),
    ]);
  },
};
