'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('companies', {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true
      },

      name: {
        type: Sequelize.STRING,
        allowNull: false
      },

      owner_id: {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: {
          model: 'users',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL'
      },

      industry_id: {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: {
          model: 'industries',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL'
      },

      company_type_id: {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: {
          model: 'company_types',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL'
      },

      company_size: {
        type: Sequelize.INTEGER,
        allowNull: true
      },

      annual_revenue: {
        type: Sequelize.DECIMAL(15, 2),
        allowNull: true
      },

      phone: {
        type: Sequelize.STRING,
        allowNull: true
      },

      email: {
        type: Sequelize.STRING,
        allowNull: true
      },

      website: {
        type: Sequelize.STRING,
        allowNull: true
      },

      linkedin: {
        type: Sequelize.STRING,
        allowNull: true
      },

      twitter: {
        type: Sequelize.STRING,
        allowNull: true
      },

      instagram: {
        type: Sequelize.STRING,
        allowNull: true
      },

      facebook: {
        type: Sequelize.STRING,
        allowNull: true
      },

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
    await queryInterface.dropTable('companies');
  }
};