const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class MemoryIntoCollection extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      MemoryIntoCollection.belongsTo(models.Memory, {
        foreignKey: 'memory_id',
      });
      MemoryIntoCollection.belongsTo(models.Collection, {
        foreignKey: 'collection_id',
      });
      MemoryIntoCollection.belongsTo(models.CollectionShare, {
        foreignKey: 'collection_id',
      });
    }
  }
  MemoryIntoCollection.init(
    {
      memory_id: {
        type: DataTypes.BIGINT(20),
      },
      collection_id: {
        type: DataTypes.BIGINT(20),
      },
      is_deleted: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
    },
    {
      sequelize,
      modelName: 'MemoryIntoCollection',
      tableName: 'memory_collection',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    }
  );
  return MemoryIntoCollection;
};
