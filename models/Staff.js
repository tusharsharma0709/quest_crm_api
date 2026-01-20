module.exports = (sequelize, DataTypes) => {
  const Staff = sequelize.define(
    "Staff",
    {
      employee_code: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
      joining_date: {
        type: DataTypes.DATEONLY,
        allowNull: false,
      },
      leave_date: {
        type: DataTypes.DATEONLY,
      },
      blood_group: {
        type: DataTypes.STRING,
      },
      is_active: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
      },
    },
    {
      tableName: "staff",
      underscored: true,
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
    }
  );

  Staff.associate = (models) => {
    Staff.belongsTo(models.User, {
      foreignKey: "user_id",
      as: "user",
    });

    Staff.belongsTo(models.Department, {
      foreignKey: "department_id",
      as: "department",
    });

    Staff.belongsTo(models.Designation, {
      foreignKey: "designation_id",
      as: "designation",
    });

    Staff.belongsTo(models.Shift, {
      foreignKey: "shift_id",
      as: "shift",
    });

    Staff.belongsTo(models.EmploymentStatus, {
      foreignKey: "employment_status_id",
      as: "employment_status",
    });

    Staff.hasOne(models.StaffAddress, {
      foreignKey: "staff_id",
      as: "address",
    });

    Staff.hasMany(models.StaffEducation, {
      foreignKey: "staff_id",
      as: "educations",
    });

    Staff.hasOne(models.StaffDesignationSalary, {
      foreignKey: "staff_id",
      as: "designation_salaries",
    });
  };

  return Staff;
};
