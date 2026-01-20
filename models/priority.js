module.exports = (sequelize, DataTypes) => {
  const Priority = sequelize.define(
    'Priority',
    {
      name: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
      },
      color: {
        type: DataTypes.STRING,
        allowNull: false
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
      tableName: 'priorities',
      underscored: true
    }
  );

  return Priority;
};