const { EmploymentStatus } = require('../../models');
const { Op } = require('sequelize');

exports.create = async (req, res) => {
  try {
    const { name, weekend_salary, holiday_salary, description } = req.body;

    if (!name) {
      return res.status(400).json({
        isSuccess: false,
        responseCode: 400,
        message: 'Name required'
      });
    }

    const exists = await EmploymentStatus.findOne({
      where: { name, is_delete: false }
    });

    if (exists) {
      return res.status(409).json({
        isSuccess: false,
        responseCode: 409,
        message: 'Employment status already exists'
      });
    }

    const status = await EmploymentStatus.create({
      name,
      weekend_salary: weekend_salary === true || weekend_salary === 'true',
      holiday_salary: holiday_salary === true || holiday_salary === 'true',
      description
    });

    res.status(201).json({
      isSuccess: true,
      responseCode: 201,
      message: 'Employment status created successfully',
      data: status
    });
  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.listAll = async (req, res) => {
  try {
    const data = await EmploymentStatus.findAll({
      where: { is_delete: false },
      order: [['id', 'DESC']]
    });

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: "Employment status retrieved successfully",
      data
    });
  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.listActive = async (req, res) => {
  try {
    const data = await EmploymentStatus.findAll({
      where: {
        is_delete: false,
        is_active: true
      },
      attributes: ['id', 'name'],
      order: [['id', 'DESC']]
    });

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: "Active employment status retrieved successfully",
      data
    });
  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
  
};

exports.update = async (req, res) => {
  try {
    const status = await EmploymentStatus.findOne({
      where: { id: req.params.id, is_delete: false }
    });

    if (!status) {
      return res.status(404).json({
        isSuccess: false,
        responseCode: 404,
        message: 'Employment status not found'
      });
    }

    const { name, weekend_salary, holiday_salary, description } = req.body;

    if (name && name !== status.name) {
      const exists = await EmploymentStatus.findOne({
        where: {
          name,
          id: { [Op.ne]: status.id },
          is_delete: false
        }
      });

      if (exists) {
        return res.status(409).json({
          isSuccess: false,
          responseCode: 409,
          message: 'Name already exists'
        });
      }

      status.name = name;
    }

    if (weekend_salary !== undefined) {
      status.weekend_salary = weekend_salary === true || weekend_salary === 'true';
    }

    if (holiday_salary !== undefined) {
      status.holiday_salary = holiday_salary === true || holiday_salary === 'true';
    }

    if (description !== undefined) {
      status.description = description;
    }

    await status.save();

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: 'Employment status updated successfully',
      data: status
    });
  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.toggleStatus = async (req, res) => {
  try {
    const status = await EmploymentStatus.findOne({
      where: { id: req.params.id, is_delete: false }
    });

    if (!status) {
      return res.status(404).json({
        isSuccess: false,
        responseCode: 404,
        message: 'Employment status not found'
      });
    }

    status.is_active = !status.is_active;
    await status.save();

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: `Employment status ${status.is_active ? 'activated' : 'deactivated'}`
    });
  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.remove = async (req, res) => {
  try {
   const status = await EmploymentStatus.findOne({
      where: { id: req.params.id, is_delete: false }
    });

    if (!status) {
      return res.status(404).json({
        isSuccess: false,
        responseCode: 404,
        message: 'Employment status not found'
      });
    }

    status.is_delete = true;
    status.is_active = false;
    await status.save();

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: 'Employment status deleted successfully'
    });
  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};