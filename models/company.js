module.exports = (sequelize, DataTypes) => {
  const Company = sequelize.define(
    'Company',
    {
      name: {
        type: DataTypes.STRING,
        allowNull: false
      },

      company_size: {
        type: DataTypes.INTEGER
      },

      annual_revenue: {
        type: DataTypes.DECIMAL(15, 2)
      },

      phone: {
        type: DataTypes.STRING
      },

      email: {
        type: DataTypes.STRING
      },

      website: {
        type: DataTypes.STRING
      },

      linkedin: {
        type: DataTypes.STRING
      },

      twitter: {
        type: DataTypes.STRING
      },

      instagram: {
        type: DataTypes.STRING
      },

      facebook: {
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
      tableName: 'companies',
      underscored: true
    }
  );

  Company.associate = (models) => {
    Company.belongsTo(models.User, {
      foreignKey: 'owner_id',
      as: 'owner'
    });

    Company.belongsTo(models.Industry, {
      foreignKey: 'industry_id',
      as: 'industry'
    });

    Company.belongsTo(models.CompanyType, {
      foreignKey: 'company_type_id',
      as: 'company_type'
    });

    Company.hasOne(models.CompanyAddress, {
      foreignKey: 'company_id',
      as: 'address'
    });
  };

  return Company;
};