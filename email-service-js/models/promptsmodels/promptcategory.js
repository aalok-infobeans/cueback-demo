const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class PromptCategory extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      PromptCategory.belongsTo(models.Prompt, {
        foreignKey: 'prompt_id',
      });
      PromptCategory.belongsTo(models.Category, {
        foreignKey: 'category_id',
      });
    }
  }
  PromptCategory.init(
    {
      prompt_id: {
        type: DataTypes.BIGINT(20),
        allowNull: false,
      },
      category_id: {
        type: DataTypes.TINYINT,
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: 'PromptCategory',
      tableName: 'prompt_category',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    }
  );
  return PromptCategory;
};
