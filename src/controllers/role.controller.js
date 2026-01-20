const { response } = require('express');
const { Role } = require('../../models');

exports.createRole = async (req, res) => {
  try {
    const { name, description } = req.body;

    if (!name) {
      return res.status(400).json({
        isSuccess: false,
        responseCode: 400,
        message: 'Role name is required'
      });
    }

    const exists = await Role.findOne({
      where: { name, is_delete: false }
    });

    if (exists) {
      return res.status(409).json({
        isSuccess: false,
        responseCode: 409,
        message: 'Role already exists'
      });
    }

    const role = await Role.create({
      name,
      description,
      is_active: true,
      is_delete: false
    });

    res.status(201).json({
      isSuccess: true,
      responseCode: 201,
      message: 'Role created successfully',
      role
    });

  } catch (error) {
    console.error('Create role error:', error);
    res.status(500).json({
      isSuccess: false,
      responseCode: 500,
      message: 'Server error'
    });
  }
};

exports.getRoles = async (req, res) => {
  try {
    const roles = await Role.findAll({
      where: { is_delete: false },
      order: [['created_at', 'DESC']]
    });

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: 'Roles retrieved successfully',
      data: roles
    });

  } catch (error) {
    res.status(500).json({
      isSuccess: false,
      responseCode: 500, 
      message: 'Server error'
    });
  }
};

exports.getActiveRoles = async (req, res) => {
  try {
    const roles = await Role.findAll({
      where: {
        is_active: true,
        is_delete: false
      },
      attributes: ['id', 'name'],
      order: [['name', 'ASC']]
    });

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: 'Active roles retrieved successfully',
      data: roles
    });

  } catch (error) {
    console.error('Get active roles error:', error);
    res.status(500).json({
      isSuccess: false,
      responseCode: 500,
      message: 'Server error'
    });
  }
};

exports.updateRole = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description } = req.body;

    const role = await Role.findOne({
      where: { id, is_delete: false }
    });

    if (!role) {
      return res.status(404).json({
        isSuccess: false,
        responseCode: 404,
        message: 'Role not found'
      });
    }

    if (role.id === 1) {
      return res.status(403).json({
        isSuccess: false,
        responseCode: 403,
        message: 'System role cannot be modified'
      });
    }

    if (name) role.name = name;
    if (description !== undefined) role.description = description;

    await role.save();

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: 'Role updated successfully',
      role
    });

  } catch (error) {
    res.status(500).json({
      isSuccess: false,
      responseCode: 500,
      message: 'Server error'
    });
  }
};

exports.toggleRoleStatus = async (req, res) => {
  try {
    const role = await Role.findOne({
      where: { id: req.params.id, is_delete: false }
    });

    if (!role) {
      return res.status(404).json({
        isSuccess: false,
        responseCode: 404,
        message: 'Role not found'
      });
    }

    if (role.id === 1) {
      return res.status(403).json({
        isSuccess: false,
        responseCode: 403,
        message: 'System role cannot be disabled'
      });
    }

    role.is_active = !role.is_active;
    await role.save();

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: `Role ${role.is_active ? 'activated' : 'deactivated'} successfully`
    });

  } catch (error) {
    res.status(500).json({
      isSuccess: false,
      responseCode: 500,
      message: 'Server error'
    });
  }
};

exports.deleteRole = async (req, res) => {
  try {
    const role = await Role.findOne({
      where: { id: req.params.id, is_delete: false }
    });

    if (!role) {
      return res.status(404).json({
        isSuccess: false,
        responseCode: 404,
        message: 'Role not found'
      });
    }

    if (role.id === 1) {
      return res.status(403).json({
        isSuccess: false,
        responseCode: 403,
        message: 'System role cannot be deleted'
      });
    }

    role.is_delete = true;
    role.is_active = false;
    await role.save();

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: 'Role deleted successfully'
    });

  } catch (error) {
    res.status(500).json({
      isSuccess: false,
      responseCode: 500,
      message: 'Server error'
    });
  }
};
