const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class NotificationFlag extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      NotificationFlag.hasMany(models.Notification, {
        foreignKey: 'flag_id',
      });
    }
  }
  NotificationFlag.init(
    {
      title: {
        type: DataTypes.STRING(50),
      },
    },
    {
      sequelize,
      modelName: 'NotificationFlag',
      tableName: 'notification_flag',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    }
  );
  return NotificationFlag;
};
