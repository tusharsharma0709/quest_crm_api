module.exports = (sequelize, DataTypes) => {
  const Contact = sequelize.define(
    'Contact',
    {
      first_name: {
        type: DataTypes.STRING,
        allowNull: false
      },
      last_name: DataTypes.STRING,

      email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
      },
      phone: DataTypes.STRING,
      birthday: DataTypes.DATEONLY,
      job_title: DataTypes.STRING,

      owner_id: DataTypes.INTEGER,
      company_id: DataTypes.INTEGER,
      department_id: DataTypes.INTEGER,
      industry_id: DataTypes.INTEGER,

      contact_source: DataTypes.STRING,
      contact_stage: DataTypes.STRING,

      twitter: DataTypes.STRING,
      linkedin: DataTypes.STRING,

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
      tableName: 'contacts',
      underscored: true
    }
  );

  Contact.associate = (models) => {
    Contact.hasOne(models.ContactAddress, {
      foreignKey: 'contact_id',
      as: 'address'
    });

    Contact.belongsTo(models.User, {
      foreignKey: 'owner_id',
      as: 'owner'
    });

    Contact.belongsTo(models.Company, {
      foreignKey: 'company_id',
      as: 'company'
    });

    Contact.belongsTo(models.Department, {
      foreignKey: 'department_id',
      as: 'department'
    });

    Contact.belongsTo(models.Industry, {
      foreignKey: 'industry_id',
      as: 'industry'
    });
  };

  return Contact;
};