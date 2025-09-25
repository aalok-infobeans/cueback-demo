const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class PromptMemory extends Model {
    static associate(models) {
      PromptMemory.belongsTo(models.Prompt, {
        foreignKey: 'prompt_id',
      });
    }
  }

  PromptMemory.init(
    {
      prompt_id: {
        type: DataTypes.BIGINT(20),
        allowNull: false,
      },
      memory_id: {
        type: DataTypes.BIGINT(20),
        allowNull: false,
      },
      user_id: {
        type: DataTypes.UUID,
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: 'PromptMemory',
      tableName: 'prompt_memory',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    }
  );
  return PromptMemory;
};
