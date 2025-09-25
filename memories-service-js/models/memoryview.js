const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class MemoryView extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      MemoryView.belongsTo(models.Memory, {
        foreignKey: 'memory_id',
      });
    }
  }
  MemoryView.init(
    {
      memory_id: {
        type: DataTypes.BIGINT(20),
      },
      user_id: {
        type: DataTypes.UUID,
      },
      count: {
        type: DataTypes.INTEGER,
      },
    },
    {
      sequelize,
      modelName: 'MemoryView',
      tableName: 'memory_view',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    }
  );
  return MemoryView;
};
