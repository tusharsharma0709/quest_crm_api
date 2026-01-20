module.exports = (sequelize, DataTypes) => {
  const RolePermission = sequelize.define(
    'RolePermission',
    {
      role_id: {
        type: DataTypes.INTEGER,
        allowNull: false
      },

      module_id: {
        type: DataTypes.INTEGER,
        allowNull: true
      },

      can_read: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
      },

      can_create: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
      },

      can_update: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
      },

      can_delete: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
      },

      is_active: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
      },

      is_delete: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
      }
    },
    {
      tableName: 'role_permissions',
      underscored: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at'
    }
  );

  RolePermission.associate = (models) => {
    RolePermission.belongsTo(models.Role, {
      foreignKey: 'role_id',
      as: 'role'
    });

    RolePermission.belongsTo(models.Module, {
      foreignKey: 'module_id',
      as: 'module'
    });
  };

  return RolePermission;
};