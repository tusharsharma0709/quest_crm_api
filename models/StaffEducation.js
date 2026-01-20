module.exports = (sequelize, DataTypes) => {
  const StaffEducation = sequelize.define(
    'StaffEducation',
    {
      degree: {
        type: DataTypes.STRING,
        allowNull: false
      },
      institution: {
        type: DataTypes.STRING,
        allowNull: false
      },
      field_of_study: DataTypes.STRING,
      result: DataTypes.STRING,
      study_start_date: DataTypes.DATEONLY,
      study_end_date: DataTypes.DATEONLY,
      is_active: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
      }
    },
    {
      tableName: 'staff_educations',
      underscored: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at'
    }
  );

  StaffEducation.associate = (models) => {
    StaffEducation.belongsTo(models.Staff, {
      foreignKey: 'staff_id',
      as: 'staff'
    });
  };

  return StaffEducation;
};