'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('contacts', {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true
      },

      first_name: {
        type: Sequelize.STRING,
        allowNull: false
      },
      last_name: Sequelize.STRING,

      email: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true
      },
      phone: Sequelize.STRING,
      birthday: Sequelize.DATEONLY,
      job_title: Sequelize.STRING,

      owner_id: {
        type: Sequelize.INTEGER,
        references: { model: 'users', key: 'id' }
      },
      company_id: {
        type: Sequelize.INTEGER,
        references: { model: 'companies', key: 'id' }
      },
      department_id: {
        type: Sequelize.INTEGER,
        references: { model: 'departments', key: 'id' }
      },
      industry_id: {
        type: Sequelize.INTEGER,
        references: { model: 'industries', key: 'id' }
      },

      contact_source: Sequelize.STRING,
      contact_stage: Sequelize.STRING,

      twitter: Sequelize.STRING,
      linkedin: Sequelize.STRING,

      is_active: {
        type: Sequelize.BOOLEAN,
        defaultValue: true
      },
      is_delete: {
        type: Sequelize.BOOLEAN,
        defaultValue: false
      },

      created_at: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
      updated_at: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      }
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('contacts');
  }
};