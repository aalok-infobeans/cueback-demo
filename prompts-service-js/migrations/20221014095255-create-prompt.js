module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('prompt', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.BIGINT(20),
      },
      prompt_question: {
        type: Sequelize.STRING(255),
      },
      category_id: {
        type: Sequelize.TINYINT,
        onDelete: 'CASCADE',
        references: {
          model: 'category',
          key: 'id',
        },
      },
      priority: {
        type: Sequelize.ENUM,
        values: ['P0', 'P1', 'P2', 'P3', 'P4', 'P5'],
      },
      display_preference: {
        type: Sequelize.ENUM,
        values: ['always', 'date', 'day_range', 'date_range'],
      },
      from_year: {
        type: Sequelize.INTEGER,
      },
      to_year: {
        type: Sequelize.INTEGER,
      },
      degree_id: {
        type: Sequelize.INTEGER,
      },
      major_id: {
        type: Sequelize.INTEGER,
      },
      minor_id: {
        type: Sequelize.INTEGER,
      },
      club_id: {
        type: Sequelize.INTEGER,
      },
      sport_id: {
        type: Sequelize.INTEGER,
      },
      dormitory_id: {
        type: Sequelize.INTEGER,
      },
      greek_affiliation_id: {
        type: Sequelize.INTEGER,
      },
      hide_user: {
        type: Sequelize.TEXT,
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
    await queryInterface.dropTable('prompt');
  },
};
