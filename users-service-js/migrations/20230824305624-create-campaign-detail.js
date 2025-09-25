module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('campaign_detail', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.BIGINT(20),
      },
      camp_id: {
        allowNull: false,
        type: Sequelize.STRING(11),
      },
      camp_name: {
        allowNull: false,
        type: Sequelize.STRING(255),
      },
      camp_month: {
        type: Sequelize.STRING(15),
      },
      camp_year: {
        type: Sequelize.STRING(15),
      },
      challenge_start_date: {
        type: Sequelize.DATE,
      },
      challenge_end_date: {
        type: Sequelize.DATE,
      },
      created_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
      updated_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal(
          'CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP'
        ),
      },
    });
  },
  async down(queryInterface) {
    await queryInterface.dropTable('campaign_detail');
  },
};
