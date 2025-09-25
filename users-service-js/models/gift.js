const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Gift extends Model {
    static associate(models) {
      Gift.hasMany(models.GiftLineItem, {
        foreignKey: 'gift_id',
      });
      Gift.belongsTo(models.User, {
        foreignKey: 'user_id',
        targetKey: 'cognito_uid',
      });
    }
  }
  Gift.init(
    {
      id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      recipient_email: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      recipient_phone: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      message: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      recipient_name: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      sender_email: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      sender_name: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      code: {
        type: DataTypes.BIGINT(32),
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
      },
      status: {
        type: DataTypes.TINYINT,
      },
      scheduled_send_at: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      timezone: {
        type: DataTypes.STRING(100),
        allowNull: true,
      },
      is_wr_updated: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
    },
    {
      sequelize,
      modelName: 'Gift',
      tableName: 'gift',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      underscored: true,
    }
  );
  return Gift;
};
