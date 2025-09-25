// MemoryBook Model
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class MemoryBook extends Model {
    static associate(models) {
      MemoryBook.hasMany(models.MemoryBookMapper, {
        foreignKey: 'book_id',
      });
    }
  }
  MemoryBook.init(
    {
      id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      title: {
        type: DataTypes.STRING(50),
      },
      user_id: {
        type: DataTypes.UUID,
        allowNull: false,
      },

      status: {
        type: DataTypes.BOOLEAN,
      },
      book_status: {
        type: DataTypes.TINYINT,
      },
    },
    {
      sequelize,
      modelName: 'MemoryBook',
      tableName: 'memory_book',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    }
  );
  return MemoryBook;
};
