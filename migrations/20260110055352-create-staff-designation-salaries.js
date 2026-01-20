'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('staff_designation_salaries', {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true
      },

      staff_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'staff',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT'
      },

      designation_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'designations',
          key: 'id'
        }
      },

      salary_amount: {
        type: Sequelize.DECIMAL(12, 2),
        allowNull: false
      },

      salary_type: {
        type: Sequelize.ENUM('monthly', 'daily', 'hourly'),
        allowNull: false,
        defaultValue: 'monthly'
      },

      commission_type: {
        type: Sequelize.ENUM('percentage', 'fixed', 'none'),
        defaultValue: 'none'
      },

      commission_value: {
        type: Sequelize.DECIMAL(8, 2)
      },

      start_date: {
        type: Sequelize.DATEONLY,
        allowNull: false
      },

      end_date: {
        type: Sequelize.DATEONLY
      },

      remarks: {
        type: Sequelize.STRING
      },

      is_active: {
        type: Sequelize.BOOLEAN,
        defaultValue: true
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
    await queryInterface.dropTable('staff_designation_salaries');
  }
};