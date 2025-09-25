module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('media', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      type: {
        type: Sequelize.ENUM,
        values: ['memory', 'cues'],
      },
      title: {
        type: Sequelize.STRING(255),
      },
      description: {
        type: Sequelize.TEXT,
      },
      content_id: {
        type: Sequelize.BIGINT(20),
      },
      media_name: {
        type: Sequelize.STRING(255),
      },
      media_path: {
        type: Sequelize.TEXT,
      },
      file_type: {
        type: Sequelize.STRING(20),
      },
      media_order: {
        type: Sequelize.TINYINT,
      },
      is_black_n_white_image: {
        type: Sequelize.BOOLEAN,
      },
      is_processed: {
        type: Sequelize.BOOLEAN,
      },
      metadata: {
        type: Sequelize.TEXT,
      },
      uploaded_by: {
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
    await queryInterface.dropTable('media');
  },
};
