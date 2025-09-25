const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Reaction extends Model {
    static associate(models) {
      Reaction.belongsTo(models.Comment, {
        foreignKey: 'comment_id',
      });
      Reaction.belongsTo(models.Reply, {
        foreignKey: 'reply_id',
      });
      Reaction.belongsTo(models.Memory, {
        foreignKey: 'memory_id',
      });
    }
  }
  Reaction.init(
    {
      id: {
        type: DataTypes.BIGINT,
        primaryKey: true,
        autoIncrement: true,
      },
      comment_id: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      reply_id: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      memory_id: {
        type: DataTypes.BIGINT,
        allowNull: true,
      },
      user_id: {
        type: DataTypes.UUID,
        allowNull: false,
      },
      reaction_type: {
        type: DataTypes.STRING(50),
        allowNull: false,
        unique: true,
      },
      reaction_emoji: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: 'Reaction',
      tableName: 'reaction',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      underscored: true,
    }
  );
  return Reaction;
};
