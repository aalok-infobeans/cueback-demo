const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class DeletedUsers extends Model {
    static associate(models) {
      DeletedUsers.belongsTo(models.User, {
        foreignKey: 'user_id',
        targetKey: 'cognito_uid',
      });
    }
  }
  DeletedUsers.init(
    {
      user_id: {
        type: DataTypes.UUID,
        allowNull: false,
      },
      reason: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      is_data_deleted: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: 'DeletedUsers',
      tableName: 'deleted_users',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    }
  );
  return DeletedUsers;
};
