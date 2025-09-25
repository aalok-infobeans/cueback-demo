const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Media extends Model {}

  Media.init(
    {
      type: {
        type: DataTypes.ENUM,
        values: ['memory', 'cues'],
      },
      title: {
        type: DataTypes.STRING(255),
      },
      caption: {
        type: DataTypes.TEXT,
      },
      content_id: {
        type: DataTypes.BIGINT(20),
      },
      media_name: {
        type: DataTypes.STRING(255),
      },
      media_path: {
        type: DataTypes.TEXT,
      },
      file_type: {
        type: DataTypes.STRING(20),
      },
      media_order: {
        type: DataTypes.TINYINT,
      },
      is_black_n_white_image: {
        type: DataTypes.BOOLEAN,
      },
      is_deleted: {
        type: DataTypes.BOOLEAN,
      },
      metadata: {
        type: DataTypes.TEXT,
      },
      uploaded_by: {
        type: DataTypes.UUID,
      },
      is_processed: {
        type: DataTypes.BOOLEAN,
      },
      is_content_media: {
        type: DataTypes.BOOLEAN,
      },
      cron_process_info: {
        type: DataTypes.BOOLEAN,
      },
      cron_process_description: {
        type: DataTypes.BOOLEAN,
      },
      processing_failed_reason: {
        type: DataTypes.TEXT,
        allowNull: true,
        comment:
          'Stores error message or failure reason if media processing fails',
      },
    },
    {
      sequelize,
      modelName: 'Media',
      tableName: 'media',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    }
  );
  return Media;
};
