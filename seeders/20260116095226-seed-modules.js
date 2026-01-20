'use strict';

module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert('modules', [
      { name: 'staff', description: 'Staff management', is_active: true, is_delete: false, created_at: new Date(), updated_at: new Date() },
      { name: 'role', description: 'Role management', is_active: true, is_delete: false, created_at: new Date(), updated_at: new Date() },
      { name: 'permission', description: 'Permission management', is_active: true, is_delete: false, created_at: new Date(), updated_at: new Date() },
      { name: 'department', description: 'Department management', is_active: true, is_delete: false, created_at: new Date(), updated_at: new Date() },
      { name: 'shift', description: 'Shift management', is_active: true, is_delete: false, created_at: new Date(), updated_at: new Date() },
      { name: 'designation', description: 'Designation management', is_active: true, is_delete: false, created_at: new Date(), updated_at: new Date() },
      { name: 'employment status', description: 'Employment status management', is_active: true, is_delete: false, created_at: new Date(), updated_at: new Date() },
      { name: 'contact source', description: 'Contact source management', is_active: true, is_delete: false, created_at: new Date(), updated_at: new Date() },
      { name: 'contact stage', description: 'Contact stage management', is_active: true, is_delete: false, created_at: new Date(), updated_at: new Date() },
      { name: 'company type', description: 'Company type management', is_active: true, is_delete: false, created_at: new Date(), updated_at: new Date() },
      { name: 'industry', description: 'Industry management', is_active: true, is_delete: false, created_at: new Date(), updated_at: new Date() },
      { name: 'task status', description: 'Task status management', is_active: true, is_delete: false, created_at: new Date(), updated_at: new Date() },
      { name: 'task type', description: 'Task type management', is_active: true, is_delete: false, created_at: new Date(), updated_at: new Date() },
      { name: 'ticket status', description: 'Ticket status management', is_active: true, is_delete:false, created_at:new Date(), updated_at:new Date() },
      { name:'ticket category' ,description:'Ticket category management' ,is_active:true ,is_delete:false ,created_at:new Date(),updated_at:new Date()},
      { name:'lead source' ,description:'Lead source management' ,is_active:true ,is_delete:false ,created_at:new Date(),updated_at:new Date()},
      { name: 'lead status', description: 'Lead status management', is_active: true, is_delete: false, created_at: new Date(), updated_at: new Date() },
      { name: 'priority', description: 'Priority management', is_active: true, is_delete: false, created_at: new Date(), updated_at: new Date() },
      { name: 'category', description: 'Category management', is_active: true, is_delete: false, created_at: new Date(), updated_at: new Date() },
      { name: 'product', description: 'Product management', is_active: true, is_delete: false, created_at: new Date(), updated_at: new Date() },
      { name: 'leads', description: 'Leads management', is_active: true, is_delete: false, created_at: new Date(), updated_at: new Date() },
      { name: 'contact', description: 'Contact management', is_active: true, is_delete: false, created_at: new Date(), updated_at: new Date() },
      { name: 'company', description: 'Company management', is_active: true, is_delete: false, created_at: new Date(), updated_at: new Date() },
      { name:'task' ,description:'Task management' ,is_active:true ,is_delete:false ,created_at:new Date(),updated_at:new Date()},
      { name:'ticket' ,description:'Ticket management' ,is_active:true ,is_delete:false ,created_at:new Date(),updated_at:new Date()},
      { name:'media' ,description:'Media management' ,is_active:true ,is_delete:false ,created_at:new Date(),updated_at:new Date()},
      { name: 'settings', description: 'Settings management', is_active: true, is_delete: false, created_at: new Date(), updated_at: new Date() }
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('modules', {
      name: ['staff', 'role', 'permission', 'department', 'shift', 'designation', 'employment status', 'contact source', 'contact stage', 'company type', 'industry', 'task status', 'task type', 'ticket status', 'ticket category', 'lead source', 'lead status', 'priority', 'category', 'product', 'leads', 'contact', 'company', 'task', 'ticket', 'media', 'settings']
    });
  }
};
