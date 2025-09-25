const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Friends extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      Friends.belongsTo(models.User, {
        foreignKey: 'requester_id',
      });
      Friends.belongsTo(models.User, {
        foreignKey: 'requestee_id',
        targetKey: 'cognito_uid',
      });
    }
  }
  Friends.init(
    {
      requester_id: {
        allowNull: false,
        type: DataTypes.UUID,
      },
      requestee_id: {
        allowNull: false,
        type: DataTypes.UUID,
      },
      is_approved: {
        allowNull: false,
        type: DataTypes.TINYINT,
        defaultValue: 0,
      },
    },
    {
      sequelize,
      modelName: 'Friends',
      tableName: 'friend',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    }
  );
  return Friends;
};
