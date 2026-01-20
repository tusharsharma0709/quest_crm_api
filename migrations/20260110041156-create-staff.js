'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('staff', {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true
      },

      user_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT'
      },

      employee_code: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true
      },

      joining_date: {
        type: Sequelize.DATEONLY,
        allowNull: false
      },

      leave_date: {
        type: Sequelize.DATEONLY,
        allowNull: true
      },

      blood_group: {
        type: Sequelize.STRING,
        allowNull: true
      },

      department_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'departments',
          key: 'id'
        }
      },

      designation_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'designations',
          key: 'id'
        }
      },

      shift_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'shifts',
          key: 'id'
        }
      },

      employment_status_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'employment_statuses',
          key: 'id'
        }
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
    await queryInterface.dropTable('staff');
  }
};