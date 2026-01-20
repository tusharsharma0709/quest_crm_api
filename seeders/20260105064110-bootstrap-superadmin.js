'use strict';

const bcrypt = require('bcrypt');

module.exports = {
  async up(queryInterface) {
    // 1️⃣ Create SuperAdmin role
    const [role] = await queryInterface.bulkInsert(
      'roles',
      [
        {
          name: 'Super Administrator',
          description: 'System Owner',
          is_active: true,
          created_at: new Date(),
          updated_at: new Date()
        }
      ],
      { returning: true }
    );

    // 2️⃣ Create SuperAdmin user
    const passwordHash = await bcrypt.hash('Admin@123', 10);

    await queryInterface.bulkInsert('users', [
      {
        name: 'Super Admin',
        email: 'superadmin@quest.com',
        mobile: '9999999999',
        password: passwordHash,
        role_id: role.id,
        is_system_admin: true,
        is_active: true,
        is_delete: false,
        created_at: new Date(),
        updated_at: new Date()
      }
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('users', null, {});
    await queryInterface.bulkDelete('roles', null, {});
  }
};
