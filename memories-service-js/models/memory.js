const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Memory extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Memory.hasMany(models.MemoryShare, {
        foreignKey: 'memory_id',
      });
      Memory.hasMany(models.MemoryView, {
        foreignKey: 'memory_id',
      });
      Memory.hasMany(models.MemoryWhoElseWasThere, {
        foreignKey: 'memory_id',
      });
      Memory.hasMany(models.MemoryCollaborator, {
        foreignKey: 'memory_id',
      });
      Memory.hasMany(models.MemoryIntoCollection, {
        foreignKey: 'memory_id',
      });
      Memory.hasMany(models.MemoryTag, {
        foreignKey: 'memory_id',
      });
      Memory.hasMany(models.MemoryBookMapper, {
        foreignKey: 'memory_id',
      });
    }
  }
  Memory.init(
    {
      date: {
        type: DataTypes.DATE,
      },
      subject: {
        type: DataTypes.STRING(50),
      },
      description: {
        type: DataTypes.TEXT,
      },
      is_image: {
        type: DataTypes.BOOLEAN,
      },
      is_digital_archive: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      whocansee: {
        type: DataTypes.TINYINT,
      },
      whoelsewasthere: {
        type: DataTypes.BOOLEAN,
      },
      location: {
        type: DataTypes.STRING(50),
      },
      is_tag: {
        type: DataTypes.BOOLEAN,
      },
      is_collection: {
        type: DataTypes.BOOLEAN,
      },
      allow_comment: {
        type: DataTypes.BOOLEAN,
      },
      is_collaborator: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      prompt_type: {
        type: DataTypes.TINYINT,
      },
      prompt_id: {
        type: DataTypes.BIGINT(20),
      },
      status: {
        type: DataTypes.TINYINT,
      },
      mindpop_id: {
        type: DataTypes.BIGINT(20),
      },
      owner_id: {
        type: DataTypes.UUID,
      },
      published_at: {
        type: DataTypes.DATE,
      },
      latitude: {
        type: DataTypes.FLOAT,
      },
      longitude: {
        type: DataTypes.FLOAT,
      },
      is_deleted: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      is_cached: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      media: {
        type: DataTypes.TEXT,
      },
      old_cue_nid: {
        type: DataTypes.STRING(50),
        defaultValue: null,
      },
      is_season: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      memory_approve: {
        type: DataTypes.TINYINT,
      },
      is_pinned_memory: {
        type: DataTypes.TINYINT,
      },
      pinned_display_start_date: {
        type: DataTypes.DATE,
      },
      pinned_display_end_date: {
        type: DataTypes.DATE,
      },
      pinned_date: {
        type: DataTypes.DATE,
      },
    },
    {
      sequelize,
      modelName: 'Memory',
      tableName: 'memory',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    }
  );
  return Memory;
};
