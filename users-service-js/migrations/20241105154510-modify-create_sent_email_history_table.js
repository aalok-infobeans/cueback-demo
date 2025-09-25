module.exports = {
  up: (queryInterface, Sequelize) => {
    // Added new column i.e. prompt_id
    return Promise.all([
      queryInterface.addColumn('sent_email_history', 'prompt_id', {
        type: Sequelize.BIGINT(20),
        allowNull: true,
      }),
    ]);
  },
  down: (queryInterface) => {
    return Promise.all([
      queryInterface.removeColumn('sent_email_history', 'prompt_id'),
    ]);
  },
};
