module.exports = (sequelize, DataTypes) => {
  const EmploymentStatus = sequelize.define(
    'EmploymentStatus',
    {
      name: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
      },
      weekend_salary: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
      },
      holiday_salary: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
      },
      description: {
        type: DataTypes.STRING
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
      tableName: 'employment_statuses',
      underscored: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at'
    }
  );

  return EmploymentStatus;
};