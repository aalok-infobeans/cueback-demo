const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class UserStatus extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    // static associate(models) {
    //   // define association here
    // }
  }
  UserStatus.init(
    {
      name: {
        allowNull: false,
        type: DataTypes.STRING(20),
        comment: '0 => InActive, 1 => Active, 2 => Approved, 3 => Denied',
      },
    },
    {
      sequelize,
      modelName: 'UserStatus',
      tableName: 'user_status',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    }
  );
  return UserStatus;
};
