const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class CollectionShare extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      CollectionShare.belongsTo(models.Collection, {
        foreignKey: 'collection_id',
      });
      CollectionShare.belongsTo(models.MemoryIntoCollection, {
        foreignKey: 'collection_id',
      });
    }
  }
  CollectionShare.init(
    {
      collection_id: {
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
      modelName: 'CollectionShare',
      tableName: 'collection_share',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    }
  );
  return CollectionShare;
};
