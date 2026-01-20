"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    const table = await queryInterface.describeTable("role_permissions");

    // Remove permission_id if it exists
    if (table.permission_id) {
      await queryInterface.removeColumn("role_permissions", "permission_id");
    }

    // Add module_id if it does not exist
    if (!table.module_id) {
      await queryInterface.addColumn("role_permissions", "module_id", {
        type: Sequelize.INTEGER,
        allowNull: false,
      });
    }

    // Ensure other permission columns exist
    const columnsToAdd = {
      can_read: false,
      can_create: false,
      can_update: false,
      can_delete: false,
      is_delete: false,
      created_at: Sequelize.literal("CURRENT_TIMESTAMP"),
      updated_at: Sequelize.literal("CURRENT_TIMESTAMP"),
    };

    for (const [columnName, defaultValue] of Object.entries(columnsToAdd)) {
      if (!table[columnName]) {
        await queryInterface.addColumn(
          "role_permissions",
          columnName,
          columnName.includes("_at")
            ? { type: Sequelize.DATE, defaultValue }
            : { type: Sequelize.BOOLEAN, defaultValue }
        );
      }
    }
  },

  async down(queryInterface, Sequelize) {
    const table = await queryInterface.describeTable("role_permissions");

    // Add back permission_id if removed
    if (!table.permission_id) {
      await queryInterface.addColumn("role_permissions", "permission_id", {
        type: Sequelize.INTEGER,
        allowNull: false,
      });
    }

    // Remove module_id if added
    if (table.module_id) {
      await queryInterface.removeColumn("role_permissions", "module_id");
    }

    // Remove other permission columns
    const columnsToRemove = [
      "can_read",
      "can_create",
      "can_update",
      "can_delete",
      "is_delete",
      "created_at",
      "updated_at",
    ];

    for (const columnName of columnsToRemove) {
      if (table[columnName]) {
        await queryInterface.removeColumn("role_permissions", columnName);
      }
    }
  },
};
