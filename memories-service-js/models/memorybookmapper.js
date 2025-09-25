// MemoryBookMapper Model
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class MemoryBookMapper extends Model {
    static associate(models) {
      MemoryBookMapper.belongsTo(models.MemoryBook, {
        foreignKey: 'book_id',
      });
      MemoryBookMapper.belongsTo(models.Memory, {
        foreignKey: 'memory_id',
      });
    }
  }
  MemoryBookMapper.init(
    {
      id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      book_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      memory_id: {
        type: DataTypes.BIGINT,
        allowNull: false,
      },
      memory_updated: {
        type: DataTypes.DATE,
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: 'MemoryBookMapper',
      tableName: 'memory_book_mapper',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    }
  );
  return MemoryBookMapper;
};
