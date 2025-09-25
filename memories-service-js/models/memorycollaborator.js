const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class MemoryCollaborator extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      MemoryCollaborator.belongsTo(models.Memory, {
        foreignKey: 'memory_id',
      });
    }
  }
  MemoryCollaborator.init(
    {
      memory_id: {
        type: DataTypes.BIGINT(20),
      },
      user_id: {
        type: DataTypes.UUID,
      },
      reminded: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      color: {
        type: DataTypes.STRING(50),
      },
      action_status: {
        type: DataTypes.TINYINT(1),
        defaultValue: 0,
      },
      last_action_date: {
        type: DataTypes.DATE,
      },
      is_deleted: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
    },
    {
      sequelize,
      modelName: 'MemoryCollaborator',
      tableName: 'memory_collaborator',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    }
  );
  return MemoryCollaborator;
};
