const { Designation } = require('../../models');
const { Op } = require('sequelize');

exports.create = async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) {
      return res.status(400).json({ isSuccess: false, responseCode: 400, message: 'Name required' });
    }

    const exists = await Designation.findOne({
      where: { name, is_delete: false }
    });

    if (exists) {
      return res.status(409).json({ isSuccess: false, responseCode: 409, message: 'Designation already exists' });
    }

    const designation = await Designation.create({ name });

    res.status(201).json({
      isSuccess: true,
      responseCode: 201,
      message: 'Designation created successfully',
      data: designation
    });
  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.listAll = async (req, res) => {
  try {
    const data = await Designation.findAll({
      where: { is_delete: false },
      order: [['id', 'DESC']]
    });

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: "Designation retrieved successfully",
      data
    });
  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.listActive = async (req, res) => {
  try {
    const data = await Designation.findAll({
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
      message: "Active designation retrieved successfully",
      data
    });
  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.update = async (req, res) => {
  try {
     const designation = await Designation.findOne({
    where: { id: req.params.id, is_delete: false }
  });

  if (!designation) {
    return res.status(404).json({ isSuccess: false, responseCode: 404, message: 'Designation not found' });
  }

  const { name } = req.body;

  if (name && name !== designation.name) {
    const exists = await Designation.findOne({
      where: {
        name,
        id: { [Op.ne]: designation.id },
        is_delete: false
      }
    });

    if (exists) {
      return res.status(409).json({ isSuccess: false, responseCode: 409, message: 'Name already exists' });
    }

      designation.name = name;
    }

    await designation.save();

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: 'Designation updated successfully',
      data: designation
    });
  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.toggleStatus = async (req, res) => {
  try {
    const designation = await Designation.findOne({
      where: { id: req.params.id, is_delete: false }
    });

    if (!designation) {
      return res.status(404).json({ isSuccess: false, responseCode: 404, message: 'Designation not found' });
    }

    designation.is_active = !designation.is_active;
    await designation.save();

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: `Designation ${designation.is_active ? 'activated' : 'deactivated'}`
    });
  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.remove = async (req, res) => {
  try {
    const designation = await Designation.findOne({
      where: { id: req.params.id, is_delete: false }
    });

    if (!designation) {
      return res.status(404).json({ isSuccess: false, responseCode: 404, message: 'Designation not found' });
    }

    designation.is_delete = true;
    designation.is_active = false;
    await designation.save();

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: 'Designation deleted successfully'
    });
  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};