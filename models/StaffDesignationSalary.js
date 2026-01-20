module.exports = (sequelize, DataTypes) => {
  const StaffDesignationSalary = sequelize.define(
    'StaffDesignationSalary',
    {
      salary_amount: {
        type: DataTypes.DECIMAL(12, 2),
        allowNull: false
      },
      salary_type: {
        type: DataTypes.ENUM('monthly', 'daily', 'hourly'),
        defaultValue: 'monthly'
      },
      commission_type: {
        type: DataTypes.ENUM('percentage', 'fixed', 'none'),
        defaultValue: 'none'
      },
      commission_value: {
        type: DataTypes.DECIMAL(8, 2)
      },
      start_date: {
        type: DataTypes.DATEONLY,
        allowNull: false
      },
      end_date: {
        type: DataTypes.DATEONLY
      },
      remarks: {
        type: DataTypes.STRING
      },
      is_active: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
      }
    },
    {
      tableName: 'staff_designation_salaries',
      underscored: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at'
    }
  );

  StaffDesignationSalary.associate = (models) => {
    StaffDesignationSalary.belongsTo(models.Staff, {
      foreignKey: 'staff_id',
      as: 'staff'
    });

    StaffDesignationSalary.belongsTo(models.Designation, {
      foreignKey: 'designation_id',
      as: 'designation'
    });
  };

  return StaffDesignationSalary;
};