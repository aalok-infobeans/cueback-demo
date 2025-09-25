const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Collection extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Collection.hasMany(models.MemoryIntoCollection, {
        foreignKey: 'collection_id',
      });
      Collection.hasMany(models.CollectionShare, {
        foreignKey: 'collection_id',
      });
    }
  }
  Collection.init(
    {
      name: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      user_id: {
        type: DataTypes.UUID,
        allowNull: false,
      },
      parent_id: {
        type: DataTypes.BIGINT(20),
        allowNull: true,
      },
      is_default: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      is_deleted: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      is_system: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      is_pinned: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      is_celebration_of_life: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      is_book: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      is_book_ordered: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      visibility: {
        type: DataTypes.TINYINT,
        defaultValue: 1,
      },
      slug: {
        type: DataTypes.STRING(255),
        allowNull: true,
        unique: true,
      },
    },
    {
      sequelize,
      modelName: 'Collection',
      tableName: 'collection',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    }
  );
  return Collection;
};
