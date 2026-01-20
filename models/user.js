module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define(
    "User",
    {
      name: DataTypes.STRING,
      email: DataTypes.STRING,
      mobile: DataTypes.STRING,
      password: DataTypes.STRING,

      role_id: DataTypes.INTEGER,

      is_system_admin: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      is_active: DataTypes.BOOLEAN,
      is_delete: DataTypes.BOOLEAN,
    },
    {
      tableName: "users",
      underscored: true,
    }
  );

  User.associate = (models) => {
    User.belongsTo(models.Role, {
      foreignKey: "role_id",
      as: "role",
    });
  };

  return User;
};
