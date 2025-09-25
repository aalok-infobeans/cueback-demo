const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class MemoryWhoElseWasThere extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      MemoryWhoElseWasThere.belongsTo(models.Memory, {
        foreignKey: 'memory_id',
      });
    }
  }
  MemoryWhoElseWasThere.init(
    {
      memory_id: {
        type: DataTypes.BIGINT(20),
      },
      user_id: {
        type: DataTypes.UUID,
      },
    },
    {
      sequelize,
      modelName: 'MemoryWhoElseWasThere',
      tableName: 'memory_who_else_was_there',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    }
  );
  return MemoryWhoElseWasThere;
};
