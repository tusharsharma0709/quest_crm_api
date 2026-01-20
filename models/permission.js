module.exports = (sequelize, DataTypes) => {
  const Permission = sequelize.define(
    'Permission',
    {
      module_id: {
        type: DataTypes.INTEGER,
        allowNull: false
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
      tableName: 'permissions',
      underscored: true
    }
  );

  Permission.associate = (models) => {
    Permission.belongsTo(models.Module, {
      foreignKey: 'module_id',
      as: 'module'
    });
  };

  return Permission;
};