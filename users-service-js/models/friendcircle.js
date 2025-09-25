const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class FriendCircle extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      FriendCircle.belongsTo(models.User, {
        foreignKey: 'creator',
      });
      FriendCircle.hasMany(models.FriendInCircle, {
        foreignKey: 'friend_circle_id',
      });
    }
  }
  FriendCircle.init(
    {
      name: {
        allowNull: false,
        type: DataTypes.STRING(20),
      },
      creator: {
        allowNull: false,
        type: DataTypes.UUID,
      },
    },
    {
      sequelize,
      modelName: 'FriendCircle',
      tableName: 'friend_circle',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    }
  );
  return FriendCircle;
};
