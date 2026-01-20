module.exports = (sequelize, DataTypes) => {
  const Lead = sequelize.define(
    'Lead',
    {
      name: DataTypes.STRING,
      email: DataTypes.STRING,
      phone: DataTypes.STRING,

      lead_owner_id: DataTypes.INTEGER,
      lead_source_id: DataTypes.INTEGER,
      lead_status_id: DataTypes.INTEGER,
      priority_id: DataTypes.INTEGER,

      lead_value: DataTypes.DECIMAL(12, 2),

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
      tableName: 'leads',
      underscored: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at'
    }
  );

  Lead.associate = (models) => {
    Lead.belongsTo(models.User, { foreignKey: 'lead_owner_id', as: 'owner' });
    Lead.belongsTo(models.LeadSource, { foreignKey: 'lead_source_id', as: 'source' });
    Lead.belongsTo(models.LeadStatus, { foreignKey: 'lead_status_id', as: 'status' });
    Lead.belongsTo(models.Priority, { foreignKey: 'priority_id', as: 'priority' });
  };

  return Lead;
};