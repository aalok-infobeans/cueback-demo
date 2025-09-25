const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class ExpiredCheckoutSession extends Model {}
  ExpiredCheckoutSession.init(
    {
      id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      customer_id: {
        type: DataTypes.STRING(100),
        allowNull: true,
      },
      email: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: 'ExpiredCheckoutSession',
      tableName: 'expired_checkout_session',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      underscored: true,
    }
  );
  return ExpiredCheckoutSession;
};
