const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class MemoryShare extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      MemoryShare.belongsTo(models.Memory, {
        foreignKey: 'memory_id',
      });
    }
  }
  MemoryShare.init(
    {
      memory_id: {
        type: DataTypes.BIGINT(20),
      },
      friend_circle_id: {
        type: DataTypes.BIGINT(20),
      },
      user_id: {
        type: DataTypes.UUID,
      },
      is_deleted: {
        type: DataTypes.BOOLEAN,
      },
    },
    {
      sequelize,
      modelName: 'MemoryShare',
      tableName: 'memory_share',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    }
  );
  return MemoryShare;
};
