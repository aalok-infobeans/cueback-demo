const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class GiftLineItem extends Model {
    static associate(models) {
      GiftLineItem.belongsTo(models.Gift, {
        foreignKey: 'gift_id',
      });
    }
  }
  GiftLineItem.init(
    {
      id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      amount: {
        type: DataTypes.BIGINT(32),
        allowNull: false,
      },
      quantity: {
        type: DataTypes.BIGINT(32),
        allowNull: true,
      },
      reference: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      tax_code: {
        type: DataTypes.STRING(255),
        allowNull: true,
        defaultValue: 'txcd_99999999',
      },
      gift_id: {
        type: DataTypes.BIGINT(32),
        allowNull: false,
      },
      price_id: {
        type: DataTypes.STRING(100),
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: 'GiftLineItem',
      tableName: 'gift_line_item',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      underscored: true,
    }
  );
  return GiftLineItem;
};
