module.exports = (sequelize, DataTypes) => {
  const Industry = sequelize.define(
    'Industry',
    {
      name: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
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
      tableName: 'industries',
      underscored: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at'
    }
  );

  return Industry;
};