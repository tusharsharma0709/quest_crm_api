'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('company_addresses', {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true
      },

      company_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'companies',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },

      billing_street: Sequelize.STRING,
      billing_city: Sequelize.STRING,
      billing_state: Sequelize.STRING,
      billing_zip: Sequelize.STRING,
      billing_country: Sequelize.STRING,

      shipping_street: Sequelize.STRING,
      shipping_city: Sequelize.STRING,
      shipping_state: Sequelize.STRING,
      shipping_zip: Sequelize.STRING,
      shipping_country: Sequelize.STRING,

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
    await queryInterface.dropTable('company_addresses');
  }
};