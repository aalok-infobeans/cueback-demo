const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Role extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      Role.hasMany(models.User, { foreignKey: 'role_id' });
    }
  }
  Role.init(
    {
      name: {
        allowNull: false,
        type: DataTypes.STRING(20),
      },
    },
    {
      sequelize,
      modelName: 'Role',
      tableName: 'role',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    }
  );
  return Role;
};
