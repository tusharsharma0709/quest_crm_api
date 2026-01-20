const { Permission, Module } = require('../../models');
const { response } = require('../app');

exports.createPermission = async (req, res) => {
  try {
    const {
      module_id,
      can_read,
      can_create,
      can_update,
      can_delete
    } = req.body;

    if (!module_id) {
      return res.status(400).json({
        isSuccess: false,
        responseCode: 400,
        message: 'module_id is required'
      });
    }

    const module = await Module.findOne({
      where: { id: module_id, is_delete: false }
    });

    if (!module) {
      return res.status(404).json({
        isSuccess: false,
        responseCode: 404,
        message: 'Module not found'
      });
    }

    const [permission] = await Permission.findOrCreate({
      where: { module_id },
      defaults: {
        can_read,
        can_create,
        can_update,
        can_delete
      }
    });

    if (!permission.isNewRecord) {
      await permission.update({
        can_read,
        can_create,
        can_update,
        can_delete
      });
    }

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: 'Permission saved successfully'
    });

  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.getPermissions = async (req, res) => {
  try {
    const permissions = await Permission.findAll({
      where: { is_delete: false },
      include: [
        {
          model: Module,
          as: 'module',
          attributes: ['id', 'name']
        }
      ],
      order: [['id', 'DESC']]
    });

    res.status(200).json({
      responseCode: 200,
      message: 'Permissions fetched successfully',
      isSuccess: true,
      data: permissions
    });
  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.togglePermissionStatus = async (req, res) => {
  try{
    const permission = await Permission.findOne({
      where: { id: req.params.id, is_delete: false }
    });

    if (!permission) {
      return res.status(404).json({ isSuccess: false, responseCode: 404, message: 'Permission not found' });
    }

    permission.is_active = !permission.is_active;
    await permission.save();

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: `Permission ${permission.is_active ? 'activated' : 'deactivated'}`
    });
  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.deletePermission = async (req, res) => {
  try{
    const permission = await Permission.findOne({
      where: { id: req.params.id, is_delete: false }
    });

    if (!permission) {
      return res.status(404).json({ isSuccess: false, responseCode: 404, message: 'Permission not found' });
    }

    permission.is_delete = true;
    permission.is_active = false;
    await permission.save();

    res.status(200).json({ isSuccess: true, responseCode: 200, message: 'Permission deleted successfully' });
  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};
