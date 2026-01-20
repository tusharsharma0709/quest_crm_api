module.exports = (sequelize, DataTypes) => {
  const ContactAddress = sequelize.define(
    'ContactAddress',
    {
      contact_id: {
        type: DataTypes.INTEGER,
        allowNull: false
      },

      present_address: DataTypes.TEXT,
      present_city: DataTypes.STRING,
      present_state: DataTypes.STRING,
      present_zip: DataTypes.STRING,
      present_country: DataTypes.STRING,

      permanent_address: DataTypes.TEXT,
      permanent_city: DataTypes.STRING,
      permanent_state: DataTypes.STRING,
      permanent_zip: DataTypes.STRING,
      permanent_country: DataTypes.STRING
    },
    {
      tableName: 'contact_addresses',
      underscored: true
    }
  );

  ContactAddress.associate = (models) => {
    ContactAddress.belongsTo(models.Contact, {
      foreignKey: 'contact_id',
      as: 'contact'
    });
  };

  return ContactAddress;
};