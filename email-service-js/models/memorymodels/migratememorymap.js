const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class MigrateMemoryMap extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
  }
  MigrateMemoryMap.init(
    {
      new_id: {
        type: DataTypes.BIGINT(20),
      },
      old_nid: {
        type: DataTypes.BIGINT(20),
      },
      is_deleted: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: 'MigrateMemoryMap',
      tableName: 'migrate_memory_map',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    }
  );
  return MigrateMemoryMap;
};
