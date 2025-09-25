module.exports = {
  up: (queryInterface) => {
    return Promise.all([
      queryInterface.sequelize.query(
        'ALTER TABLE memory CHANGE COLUMN location location VARCHAR(255)'
      ),
    ]);
  },
};
