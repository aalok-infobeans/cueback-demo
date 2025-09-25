module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('memory', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.BIGINT(20),
      },
      date: {
        type: Sequelize.DATE,
      },
      subject: {
        type: Sequelize.STRING(50),
      },
      description: {
        type: Sequelize.TEXT,
      },
      is_image: {
        type: Sequelize.BOOLEAN,
      },
      is_digital_archive: {
        type: Sequelize.BOOLEAN,
        defaultValue: false,
      },
      whocansee: {
        type: Sequelize.TINYINT,
      },
      whoelsewasthere: {
        type: Sequelize.BOOLEAN,
      },
      location: {
        type: Sequelize.STRING(50),
      },
      is_tag: {
        type: Sequelize.BOOLEAN,
      },
      is_collection: {
        type: Sequelize.BOOLEAN,
      },
      allow_comment: {
        type: Sequelize.BOOLEAN,
      },
      is_collaborator: {
        type: Sequelize.BOOLEAN,
        defaultValue: false,
      },
      prompt_type: {
        type: Sequelize.TINYINT,
      },
      prompt_id: {
        type: Sequelize.BIGINT(20),
      },
      status: {
        type: Sequelize.TINYINT,
      },
      mindpop_id: {
        type: Sequelize.BIGINT(20),
      },
      owner_id: {
        type: Sequelize.UUID,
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
    await queryInterface.dropTable('memory');
  },
};
