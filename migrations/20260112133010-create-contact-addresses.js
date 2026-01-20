'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('contact_addresses', {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true
      },

      contact_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'contacts', key: 'id' },
        onDelete: 'CASCADE'
      },

      present_address: Sequelize.TEXT,
      present_city: Sequelize.STRING,
      present_state: Sequelize.STRING,
      present_zip: Sequelize.STRING,
      present_country: Sequelize.STRING,

      permanent_address: Sequelize.TEXT,
      permanent_city: Sequelize.STRING,
      permanent_state: Sequelize.STRING,
      permanent_zip: Sequelize.STRING,
      permanent_country: Sequelize.STRING,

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
    await queryInterface.dropTable('contact_addresses');
  }
};