const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class WhoCanSeeMemory extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    // static associate(models) {}
  }
  WhoCanSeeMemory.init(
    {
      name: {
        allowNull: false,
        type: DataTypes.STRING(100),
        comment:
          '1 => Private, 2 => Select Friends, 3 => All Friends, 4 => Public',
      },
    },
    {
      sequelize,
      modelName: 'WhoCanSeeMemory',
      tableName: 'whocansee_memory',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    }
  );
  return WhoCanSeeMemory;
};
