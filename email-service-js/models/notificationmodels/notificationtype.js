const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class NotificationType extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      NotificationType.hasMany(models.Notification, {
        foreignKey: 'notification_type_id',
      });
    }
  }
  NotificationType.init(
    {
      title: {
        type: DataTypes.STRING(500),
      },
      status: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      template: {
        type: DataTypes.TEXT,
      },
    },
    {
      sequelize,
      modelName: 'NotificationType',
      tableName: 'notification_type',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    }
  );
  return NotificationType;
};
