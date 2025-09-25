const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class SelfPurchase extends Model {
    static associate(models) {
      SelfPurchase.hasMany(models.SelfPurchaseLineItem, {
        foreignKey: 'self_purchase_id',
      });
      SelfPurchase.belongsTo(models.User, {
        foreignKey: 'user_id',
        targetKey: 'cognito_uid',
      });
    }
  }
  SelfPurchase.init(
    {
      id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      email: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      name: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      book_title: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      dedication: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      user_id: {
        type: DataTypes.UUID,
        allowNull: true,
      },
      email_sent_at: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      status: {
        type: DataTypes.TINYINT,
        allowNull: true,
      },
      is_wr_updated: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
    },
    {
      sequelize,
      modelName: 'SelfPurchase',
      tableName: 'self_purchase',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      underscored: true,
    }
  );
  return SelfPurchase;
};
