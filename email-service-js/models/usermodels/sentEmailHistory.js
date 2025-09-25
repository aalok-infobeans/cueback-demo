const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class SentEmailHistory extends Model {
    static associate(models) {
      SentEmailHistory.belongsTo(models.User, {
        foreignKey: 'user_id',
        targetKey: 'cognito_uid',
      });
    }
  }
  SentEmailHistory.init(
    {
      user_id: {
        type: DataTypes.UUID,
        allowNull: false,
      },
      user_email: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      sent_mail_type: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      prompt_id: {
        type: DataTypes.BIGINT(20),
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: 'SentEmailHistory',
      tableName: 'sent_email_history',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    }
  );
  return SentEmailHistory;
};
