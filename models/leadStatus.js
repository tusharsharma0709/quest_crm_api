module.exports = (sequelize, DataTypes) => {
  const LeadStatus = sequelize.define(
    'LeadStatus',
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
      tableName: 'lead_statuses',
      underscored: true
    }
  );

  return LeadStatus;
};