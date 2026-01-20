module.exports = (sequelize, DataTypes) => {
  const StaffAddress = sequelize.define(
    'StaffAddress',
    {
      street: DataTypes.STRING,
      city: DataTypes.STRING,
      state: DataTypes.STRING,
      zip_code: DataTypes.STRING,
      country: DataTypes.STRING,
      is_active: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
      }
    },
    {
      tableName: 'staff_addresses',
      underscored: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at'
    }
  );

  StaffAddress.associate = (models) => {
    StaffAddress.belongsTo(models.Staff, {
      foreignKey: 'staff_id',
      as: 'staff'
    });
  };

  return StaffAddress;
};