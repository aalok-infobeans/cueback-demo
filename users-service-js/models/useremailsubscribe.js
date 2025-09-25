const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class UserEmailSubscribe extends Model {
    static associate(models) {
      UserEmailSubscribe.belongsTo(models.User, {
        foreignKey: 'user_id',
        targetKey: 'cognito_uid',
      });
    }
  }

  UserEmailSubscribe.init(
    {
      user_id: {
        type: DataTypes.UUID,
        allowNull: false,
      },
      subscription_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      is_subscribed: {
        type: DataTypes.ENUM,
        values: ['yes', 'no'],
      },
    },
    {
      sequelize,
      modelName: 'UserEmailSubscribe',
      tableName: 'user_email_subscribe',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    }
  );

  return UserEmailSubscribe;
};
