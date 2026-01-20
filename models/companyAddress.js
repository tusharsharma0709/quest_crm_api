module.exports = (sequelize, DataTypes) => {
  const CompanyAddress = sequelize.define(
    'CompanyAddress',
    {
      billing_street: DataTypes.STRING,
      billing_city: DataTypes.STRING,
      billing_state: DataTypes.STRING,
      billing_zip: DataTypes.STRING,
      billing_country: DataTypes.STRING,

      shipping_street: DataTypes.STRING,
      shipping_city: DataTypes.STRING,
      shipping_state: DataTypes.STRING,
      shipping_zip: DataTypes.STRING,
      shipping_country: DataTypes.STRING
    },
    {
      tableName: 'company_addresses',
      underscored: true
    }
  );

  CompanyAddress.associate = (models) => {
    CompanyAddress.belongsTo(models.Company, {
      foreignKey: 'company_id',
      as: 'company'
    });
  };

  return CompanyAddress;
};