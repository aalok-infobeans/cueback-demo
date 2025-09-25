const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class PromptUserHide extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      PromptUserHide.belongsTo(models.Prompt, {
        foreignKey: 'prompt_id',
      });
    }
  }
  PromptUserHide.init(
    {
      user_id: {
        type: DataTypes.UUID,
      },
      prompt_id: {
        type: DataTypes.BIGINT(20),
      },
      hidden_by: {
        type: DataTypes.TINYINT,
      },
    },
    {
      sequelize,
      modelName: 'PromptUserHide',
      tableName: 'prompt_user_hide',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    }
  );
  return PromptUserHide;
};
