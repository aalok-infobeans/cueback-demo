const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Prompt extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Prompt.hasMany(models.PromptCategory, {
        foreignKey: 'prompt_id',
      });
      Prompt.hasMany(models.PromptUserInteractionScore, {
        foreignKey: 'prompt_id',
      });
      Prompt.hasMany(models.PromptInteractionLog, {
        foreignKey: 'prompt_id',
      });
      Prompt.hasMany(models.PromptUserHide, {
        foreignKey: 'prompt_id',
      });
      Prompt.hasMany(models.Subprompt, {
        foreignKey: 'parent_prompt_id',
      });
      Prompt.hasMany(models.PromptMemory, {
        foreignKey: 'prompt_id',
      });
    }
  }
  Prompt.init(
    {
      prompt_question: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      alternate_prompt_title: {
        type: DataTypes.STRING(500),
        allowNull: false,
      },
      memory_title: {
        type: DataTypes.STRING(500),
        allowNull: false,
      },
      priority: {
        type: DataTypes.ENUM,
        values: ['P0', 'P1', 'P2', 'P3', 'P4', 'P5'],
      },
      display_preference: {
        type: DataTypes.ENUM,
        values: ['always', 'date', 'day_range', 'date_range'],
      },
      age_lower_bound: {
        type: DataTypes.INTEGER,
      },
      age_upper_bound: {
        type: DataTypes.INTEGER,
      },
      degree_id: {
        type: DataTypes.INTEGER,
      },
      major_id: {
        type: DataTypes.INTEGER,
      },
      minor_id: {
        type: DataTypes.INTEGER,
      },
      club_id: {
        type: DataTypes.INTEGER,
      },
      sport_id: {
        type: DataTypes.INTEGER,
      },
      dormitory_id: {
        type: DataTypes.INTEGER,
      },
      greek_affiliation_id: {
        type: DataTypes.INTEGER,
      },
      hide_user: {
        type: DataTypes.TEXT,
      },
      is_deleted: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      is_prompt_of_week: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      prompt_of_week_date: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      is_onboarding_prompt: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
      },
      image: {
        type: DataTypes.STRING(200),
        allowNull: false,
      },
      custom_keywords: {
        type: DataTypes.STRING(200),
        allowNull: false,
      },
      onboarding_prompt_age: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      is_challenge_prompt: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
      },
      challenge_prompt_header: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      challenge_prompt_position: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: 'Prompt',
      tableName: 'prompt',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    }
  );
  return Prompt;
};
