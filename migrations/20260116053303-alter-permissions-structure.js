'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    // remove old column
    await queryInterface.removeColumn('permissions', 'action');

    // add permission flags
    await queryInterface.addColumn('permissions', 'can_read', {
      type: Sequelize.BOOLEAN,
      defaultValue: false
    });

    await queryInterface.addColumn('permissions', 'can_create', {
      type: Sequelize.BOOLEAN,
      defaultValue: false
    });

    await queryInterface.addColumn('permissions', 'can_update', {
      type: Sequelize.BOOLEAN,
      defaultValue: false
    });

    await queryInterface.addColumn('permissions', 'can_delete', {
      type: Sequelize.BOOLEAN,
      defaultValue: false
    });

    // add active + soft delete
    await queryInterface.addColumn('permissions', 'is_active', {
      type: Sequelize.BOOLEAN,
      defaultValue: true
    });

    await queryInterface.addColumn('permissions', 'is_delete', {
      type: Sequelize.BOOLEAN,
      defaultValue: false
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.addColumn('permissions', 'action', {
      type: Sequelize.STRING,
      allowNull: false
    });

    await queryInterface.removeColumn('permissions', 'can_read');
    await queryInterface.removeColumn('permissions', 'can_create');
    await queryInterface.removeColumn('permissions', 'can_update');
    await queryInterface.removeColumn('permissions', 'can_delete');
    await queryInterface.removeColumn('permissions', 'is_active');
    await queryInterface.removeColumn('permissions', 'is_delete');
  }
};