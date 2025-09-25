module.exports = {
  up: (queryInterface) => {
    return Promise.all([
      queryInterface.sequelize.query(
        'ALTER TABLE memory CHANGE COLUMN subject subject VARCHAR(500)'
      ),
    ]);
  },
};
