'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('staff_educations', {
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

      degree: {
        type: Sequelize.STRING,
        allowNull: false
      },

      institution: {
        type: Sequelize.STRING,
        allowNull: false
      },

      field_of_study: {
        type: Sequelize.STRING
      },

      result: {
        type: Sequelize.STRING
      },

      study_start_date: {
        type: Sequelize.DATEONLY
      },

      study_end_date: {
        type: Sequelize.DATEONLY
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
    await queryInterface.dropTable('staff_educations');
  }
};