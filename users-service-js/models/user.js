const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      User.belongsTo(models.Role, {
        foreignKey: 'role_id',
      });
      User.hasMany(models.FriendCircle, {
        foreignKey: 'creator',
      });
      User.hasMany(models.Friends, {
        foreignKey: 'requester_id',
      });
      User.hasMany(models.FriendInCircle, {
        foreignKey: 'user_id',
      });
      User.hasMany(models.Friends, {
        foreignKey: 'requestee_id',
      });
      User.hasMany(models.UserEmailSubscribe, {
        foreignKey: 'user_id',
        sourceKey: 'cognito_uid',
      });
      User.hasMany(models.Gift, {
        foreignKey: 'user_id',
      });
    }
  }
  User.init(
    {
      cognito_uid: {
        type: DataTypes.UUID,
        allowNull: false,
        unique: true,
      },
      first_name: {
        type: DataTypes.STRING(50),
      },
      middle_name: {
        type: DataTypes.STRING(50),
      },
      last_name: {
        type: DataTypes.STRING(50),
      },
      mobile: {
        type: DataTypes.STRING(15),
      },
      primary_email: {
        type: DataTypes.STRING(50),
      },
      secondary_email: {
        type: DataTypes.STRING(50),
      },
      password: {
        type: DataTypes.TEXT,
      },
      registered_at: {
        type: DataTypes.DATE,
      },
      last_login_at: {
        type: DataTypes.DATE,
      },
      dormetory_id: {
        type: DataTypes.BIGINT(20),
      },
      state_id: {
        type: DataTypes.INTEGER,
      },
      country_id: {
        type: DataTypes.INTEGER,
      },
      role_id: {
        type: DataTypes.INTEGER,
      },
      referral_code: {
        type: DataTypes.STRING(50),
      },
      is_reffered: {
        type: DataTypes.BOOLEAN,
      },
      address1: {
        type: DataTypes.STRING(50),
      },
      address2: {
        type: DataTypes.STRING(50),
      },
      status: {
        type: DataTypes.INTEGER,
      },
      zip_code: {
        type: DataTypes.STRING,
      },
      device_id: {
        type: DataTypes.STRING,
      },
      auth_redirect_url: {
        type: DataTypes.TEXT,
      },
      config: {
        type: DataTypes.JSON,
      },

      birth_year: {
        type: DataTypes.INTEGER,
      },
      bio: {
        type: DataTypes.STRING,
      },
      profile_picture: {
        type: DataTypes.JSON,
      },
      login_count: {
        type: DataTypes.INTEGER,
      },
      verification_code: {
        type: DataTypes.INTEGER,
      },
      is_verification_code_used: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },
      last_active_time: {
        type: DataTypes.DATE,
      },
      cognito_meta_data: {
        type: DataTypes.TEXT,
      },
      provider_name: {
        type: DataTypes.STRING(50),
      },
      is_migrated: {
        type: DataTypes.BOOLEAN,
      },
      is_password_changed_forcefully: {
        type: DataTypes.BOOLEAN,
      },
      referred_by: {
        type: DataTypes.UUID,
      },
      invite_background_image: {
        type: DataTypes.TEXT,
      },
      is_msm_user: {
        type: DataTypes.BOOLEAN,
      },
      timezone: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      is_collection_shared: {
        type: DataTypes.BOOLEAN,
      },
      identity_provider_user_id: {
        type: DataTypes.STRING,
      },
      change_email_request: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },
      new_email: {
        type: DataTypes.STRING(50),
      },
      is_feedback_email_sent: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },
      is_24hr_no_memory_survey_sent: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },
      is_first_memory_survey_sent: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },
      is_72hr_no_memory_survey_sent: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },
      verified_at: {
        type: DataTypes.DATE,
        allowNull: true,
        defaultValue: null,
      },
      is_summer_update_sent: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },
      config_old: {
        type: DataTypes.JSON,
        allowNull: true,
        defaultValue: null,
      },
    },
    {
      sequelize,
      modelName: 'User',
      tableName: 'user',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    }
  );
  return User;
};
