module.exports = (sequelize, DataTypes) => {
  const LeadSource = sequelize.define(
    'LeadSource',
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
      tableName: 'lead_sources',
      underscored: true
    }
  );

  return LeadSource;
};