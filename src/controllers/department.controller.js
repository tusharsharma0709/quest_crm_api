const { Department } = require('../../models');
const { Op } = require('sequelize');

exports.create = async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) {
      return res.status(400).json({
        isSuccess: false,
        responseCode: 400,
        message: 'Name is required'
      });
    }

    const exists = await Department.findOne({
      where: { name, is_delete: false }
    });

    if (exists) {
      return res.status(409).json({
        isSuccess: false,
        responseCode: 409,
        message: 'Department already exists'
      });
    }

    const department = await Department.create({ name });

    res.status(201).json({
      isSuccess: true,
      responseCode: 201,
      message: 'Department created successfully',
      data: department
    });

  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.listAll = async (req, res) => {
  try{
    const data = await Department.findAll({
      where: { is_delete: false },
      order: [['id', 'DESC']]
    });

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: 'Departments retrieved successfully',
      data
    });
  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
  
};

exports.listActive = async (req, res) => {
  try {
    const data = await Department.findAll({
      where: {
        is_active: true,
        is_delete: false
      },
      attributes: ['id', 'name'],
      order: [['id', 'DESC']]
    });

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: 'Active departments retrieved successfully',
      data
    });
  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
  
};

exports.update = async (req, res) => {
  try {
    const dept = await Department.findOne({
      where: { id: req.params.id, is_delete: false }
    });

    if (!dept) {
      return res.status(404).json({
        isSuccess: false,
        responseCode: 404,
        message: 'Department not found'
      });
    }

    const { name } = req.body;

    if (name && name !== dept.name) {
      const exists = await Department.findOne({
        where: {
          name,
          id: { [Op.ne]: dept.id },
          is_delete: false
        }
      });

      if (exists) {
        return res.status(409).json({
          isSuccess: false,
          responseCode: 409,
          message: 'Department name already exists'
        });
      }

      dept.name = name;
    }

    await dept.save();

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: 'Department updated successfully',
      data: dept
    });

  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.toggleActive = async (req, res) => {
  try {
    const dept = await Department.findOne({
      where: { id: req.params.id, is_delete: false }
    });

    if (!dept) {
      return res.status(404).json({
        isSuccess: false,
        responseCode: 404,
        message: 'Department not found'
      });
    }

    dept.is_active = !dept.is_active;
    await dept.save();

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: `Department ${dept.is_active ? 'activated' : 'deactivated'}`
    });
  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.remove = async (req, res) => {
  try {
    const dept = await Department.findOne({
      where: { id: req.params.id, is_delete: false }
    });

    if (!dept) {
      return res.status(404).json({
        isSuccess: false,
        responseCode: 404,
        message: 'Department not found'
      });
    }

    dept.is_delete = true;
    dept.is_active = false;
    await dept.save();

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: 'Department deleted successfully'
    });
  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};