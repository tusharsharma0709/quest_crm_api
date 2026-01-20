module.exports = (sequelize, DataTypes) => {
  const Module = sequelize.define(
    'Module',
    {
      name: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
      },
      description: DataTypes.STRING,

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
      tableName: 'modules',
      underscored: true
    }
  );

  Module.associate = (models) => {
    Module.hasMany(models.Permission, {
      foreignKey: 'module_id',
      as: 'permissions'
    });
    Module.hasMany(models.RolePermission, {
      foreignKey: 'module_id',
      as: 'role_permissions'
    });
  };
  return Module;
};