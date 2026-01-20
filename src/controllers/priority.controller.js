const { Op } = require('sequelize');
const { Priority } = require('../../models');

exports.create = async (req, res) => {
  try {
    const { name, color } = req.body;

    if (!name || !color) {
      return res.status(400).json({
        isSuccess: false,
        responseCode: 400,
        message: 'Name and color required'
      });
    }

    const exists = await Priority.findOne({
      where: { name, is_delete: false }
    });

    if (exists) {
      return res.status(409).json({
        isSuccess: false,
        responseCode: 409,
        message: 'Priority already exists'
      });
    }

    const priority = await Priority.create({ name, color });

    res.status(201).json({
      isSuccess: true,
      responseCode: 201,
      message: 'Priority created successfully',
      data: priority
    });
  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.getAllPriorities = async (req, res) => {
  try {
    const priorities = await Priority.findAll({
      where: { is_delete: false },
      order: [['created_at', 'DESC']]
    });

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: 'Priorities retrieved successfully',
      data: priorities
    });
  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.getActivePriorities = async (req, res) => {
  try {
    const priorities = await Priority.findAll({
      where: {
        is_active: true,
        is_delete: false
      },
      attributes: ['id', 'name', 'color'],
      order: [['name', 'ASC']]
    });

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: 'Active priorities retrieved successfully',
      data: priorities
    });
  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.update = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, color } = req.body;

    const priority = await Priority.findByPk(id);
    if (!priority || priority.is_delete) {
      return res.status(404).json({
        isSuccess: false,
        responseCode: 404,
        message: 'Priority not found'
      });
    }

    if (name) {
      const exists = await Priority.findOne({
        where: {
          name,
          id: { [Op.ne]: id },
          is_delete: false
        }
      });

      if (exists) {
        return res.status(409).json({
          isSuccess: false,
          responseCode: 409,
          message: 'Priority name already exists'
        });
      }

      priority.name = name;
    }

    if (color) priority.color = color;

    await priority.save();

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: 'Priority updated successfully',
      data: priority
    });
  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.toggleStatus = async (req, res) => {
  try {
    const priority = await Priority.findByPk(req.params.id);

    if (!priority || priority.is_delete) {
      return res.status(404).json({
        isSuccess: false,
        responseCode: 404,
        message: 'Priority not found'
      });
    }

    priority.is_active = !priority.is_active;
    await priority.save();

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: `Priority ${priority.is_active ? 'activated' : 'deactivated'}`
    });
  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.remove = async (req, res) => {
  try {
    const priority = await Priority.findByPk(req.params.id);

    if (!priority || priority.is_delete) {
      return res.status(404).json({
        isSuccess: false,
        responseCode: 404,
        message: 'Priority not found'
      });
    }

    priority.is_delete = true;
    priority.is_active = false;
    await priority.save();

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: 'Priority deleted successfully'
    });
  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};