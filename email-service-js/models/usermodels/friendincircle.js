const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class FriendInCircle extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      FriendInCircle.belongsTo(models.FriendCircle, {
        foreignKey: 'friend_circle_id',
      });
      FriendInCircle.belongsTo(models.User, {
        foreignKey: 'user_id',
        targetKey: 'cognito_uid',
      });
    }
  }
  FriendInCircle.init(
    {
      friend_circle_id: {
        allowNull: false,
        type: DataTypes.INTEGER,
      },
      user_id: {
        allowNull: false,
        type: DataTypes.UUID,
      },
    },
    {
      sequelize,
      modelName: 'FriendInCircle',
      tableName: 'user_in_friend_circle',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    }
  );
  return FriendInCircle;
};
