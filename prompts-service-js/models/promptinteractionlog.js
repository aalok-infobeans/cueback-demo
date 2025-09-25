const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class PromptInteractionLog extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      PromptInteractionLog.belongsTo(models.Prompt, {
        foreignKey: 'prompt_id',
      });
    }
  }
  PromptInteractionLog.init(
    {
      user_id: {
        type: DataTypes.UUID,
      },
      prompt_id: {
        type: DataTypes.BIGINT(20),
      },
      viewed: {
        type: DataTypes.INTEGER(),
      },
      responded: {
        type: DataTypes.INTEGER(),
      },
      collaborated: {
        type: DataTypes.INTEGER(),
      },
      clicked: {
        type: DataTypes.INTEGER(),
      },
      hide: {
        type: DataTypes.INTEGER(),
      },
    },
    {
      sequelize,
      modelName: 'PromptInteractionLog',
      tableName: 'prompt_interaction_log',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    }
  );
  return PromptInteractionLog;
};
