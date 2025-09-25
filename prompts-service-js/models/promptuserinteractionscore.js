const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class PromptUserInteractionScore extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      PromptUserInteractionScore.belongsTo(models.Prompt, {
        foreignKey: 'prompt_id',
      });
    }
  }
  PromptUserInteractionScore.init(
    {
      user_id: {
        type: DataTypes.UUID,
      },
      prompt_id: {
        type: DataTypes.BIGINT(20),
      },
      score: {
        type: DataTypes.DECIMAL(5, 2),
      },
      sequential_id: {
        type: DataTypes.BIGINT(20),
      },
    },
    {
      sequelize,
      modelName: 'PromptUserInteractionScore',
      tableName: 'prompt_user_interaction_score',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    }
  );
  return PromptUserInteractionScore;
};
