const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class MemoryTag extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      MemoryTag.belongsTo(models.Memory, {
        foreignKey: 'memory_id',
      });
    }
  }
  MemoryTag.init(
    {
      memory_id: {
        type: DataTypes.BIGINT(20),
      },
      tag: {
        type: DataTypes.STRING(255),
      },
    },
    {
      sequelize,
      modelName: 'MemoryTag',
      tableName: 'memory_tag',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    }
  );
  return MemoryTag;
};
