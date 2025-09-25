const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Subprompt extends Model {
    static associate(models) {
      Subprompt.belongsTo(models.Prompt, {
        foreignKey: 'parent_prompt_id',
      });
    }
  }
  Subprompt.init(
    {
      subprompt_question: {
        type: DataTypes.STRING(500),
        allowNull: false,
      },
      subprompt_image: {
        type: DataTypes.STRING(200),
        allowNull: true,
      },
      alternate_subprompt_title: {
        type: DataTypes.STRING(500),
        allowNull: true,
      },
      parent_prompt_id: {
        type: DataTypes.TINYINT,
        allowNull: false,
        references: {
          model: 'Prompt',
          key: 'id',
        },
      },
    },
    {
      sequelize,
      modelName: 'Subprompt',
      tableName: 'subprompt',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    }
  );

  return Subprompt;
};
