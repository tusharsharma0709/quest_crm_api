const { response } = require('express');
const { Role, Permission, RolePermission, Module } = require('../../models');

exports.saveRolePermissions = async (req, res) => {
  try {
    const { role_id, permissions } = req.body;

    /**
     permissions = [
       {
         module_id: 1,
         can_read: true,
         can_create: false,
         can_update: true,
         can_delete: false
       }
     ]
    */

    for (const p of permissions) {
      const [row] = await RolePermission.findOrCreate({
        where: {
          role_id,
          module_id: p.module_id
        },
        defaults: {
          ...p,
          is_active: true,
          is_delete: false
        }
      });

      if (!row.isNewRecord) {
        await row.update({
          can_read: p.can_read,
          can_create: p.can_create,
          can_update: p.can_update,
          can_delete: p.can_delete,
          is_delete: false,
          is_active: true
        });
      }
    }

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: 'Permissions updated successfully'
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.getRolePermissions = async (req, res) => {
  try {
    const { role_id } = req.params;

    const modules = await Module.findAll({
      where: { is_delete: false },
      attributes: ['id', 'name'],
      include: [
        {
          model: RolePermission,
          as: 'role_permissions',
          required: false,
          where: {
            role_id,
            is_delete: false
          }
        }
      ],
      order: [['id', 'ASC']]
    });

    const data = modules.map(m => {
      const rp = m.role_permissions?.[0];

      return {
        module_id: m.id,
        module_name: m.name,
        can_read: rp?.can_read || false,
        can_create: rp?.can_create || false,
        can_update: rp?.can_update || false,
        can_delete: rp?.can_delete || false
      };
    });

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: 'Role permissions fetched successfully',
      data
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};