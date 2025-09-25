const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Notification extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Notification.belongsTo(models.NotificationFlag, {
        foreignKey: 'flag_id',
      });
      Notification.belongsTo(models.NotificationType, {
        foreignKey: 'notification_type_id',
      });
    }
  }
  Notification.init(
    {
      memory_id: {
        type: DataTypes.BIGINT(20),
      },
      notification_type_id: {
        type: DataTypes.INTEGER,
      },
      from_user_id: {
        type: DataTypes.UUID,
      },
      to_user_id: {
        type: DataTypes.UUID,
      },
      mail_status: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      flag_id: {
        type: DataTypes.TINYINT(),
      },
      comment_id: {
        type: DataTypes.BIGINT(20),
      },
      reply_id: {
        type: DataTypes.BIGINT(20),
      },
      data: {
        type: DataTypes.JSON,
      },
      reaction_id: {
        type: DataTypes.BIGINT(20),
      },
    },
    {
      sequelize,
      modelName: 'Notification',
      tableName: 'notification',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    }
  );
  return Notification;
};
