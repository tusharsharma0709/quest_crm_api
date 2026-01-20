const { Shift } = require('../../models');
const { Op } = require('sequelize');

exports.create = async (req, res) => {
  try{
    const { name, start_time, end_time } = req.body;

    if (!name || !start_time || !end_time) {
      return res.status(400).json({
        isSuccess: false,
        responseCode: 400,
        message: 'Name, start_time and end_time required'
      });
    }

    const exists = await Shift.findOne({
      where: { name, is_delete: false }
    });

    if (exists) {
      return res.status(409).json({
        isSuccess: false,
        responseCode: 409,
        message: 'Shift already exists'
      });
    }

    const shift = await Shift.create({ name, start_time, end_time });

    res.status(201).json({
      isSuccess: true,
      responseCode: 201,
      message: 'Shift created successfully',
      data: shift
    });
  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.listAll = async (req, res) => {
  try {
    const shifts = await Shift.findAll({
      where: { is_delete: false },
      order: [['id', 'DESC']]
    });

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: "Shifts retrieved successfully",
      data: shifts
    });
  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.listActive = async (req, res) => {
  try {
    const shifts = await Shift.findAll({
      where: {
        is_delete: false,
        is_active: true
      },
      attributes: ['id', 'name', 'start_time', 'end_time'],
      order: [['id', 'DESC']]
    });

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: "Active shifts retrieved successfully",
      data: shifts
    });
  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.update = async (req, res) => {
  try {
    const shift = await Shift.findOne({
      where: { id: req.params.id, is_delete: false }
    });

    if (!shift) {
      return res.status(404).json({
        isSuccess: false,
        responseCode: 404,
        message: 'Shift not found'
      });
    }

    const { name, start_time, end_time } = req.body;

    if (name && name !== shift.name) {
      const exists = await Shift.findOne({
        where: {
          name,
          id: { [Op.ne]: shift.id },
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

      shift.name = name;
    }

    if (start_time !== undefined) shift.start_time = start_time;
    if (end_time !== undefined) shift.end_time = end_time;

    await shift.save();

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: 'Shift updated successfully',
      data: shift
    });
  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.toggleStatus = async (req, res) => {
  try {
    const shift = await Shift.findOne({
      where: { id: req.params.id, is_delete: false }
    });

    if (!shift) {
      return res.status(404).json({
        isSuccess: false,
        responseCode: 404,
        message: 'Shift not found'
      });
    }

    shift.is_active = !shift.is_active;
    await shift.save();

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: `Shift ${shift.is_active ? 'activated' : 'deactivated'}`
    });
  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.remove = async (req, res) => {
  try {
    const shift = await Shift.findOne({
      where: { id: req.params.id, is_delete: false }
    });

    if (!shift) {
      return res.status(404).json({
        isSuccess: false,
        responseCode: 404,
        message: 'Shift not found'
      });
    }

    shift.is_delete = true;
    shift.is_active = false;
    await shift.save();

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: 'Shift deleted successfully'
    });
  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};