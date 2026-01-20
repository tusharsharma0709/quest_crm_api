const { CompanyType } = require('../../models');
const { Op } = require('sequelize');

exports.create = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ isSuccess: false, responseCode: 400, message: 'Name is required' });
    }

    const exists = await CompanyType.findOne({
      where: { name, is_delete: false }
    });

    if (exists) {
      return res.status(409).json({ isSuccess: false, responseCode: 409, message: 'Company type already exists' });
    }

    const type = await CompanyType.create({ name });

    res.status(201).json({
      isSuccess: true,
      responseCode: 201,
      message: 'Company type created successfully',
      data: type
    });

  } catch (err) {
    console.error('Create company type error:', err);
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.listAll = async (req, res) => {
  try {
    const data = await CompanyType.findAll({
      where: { is_delete: false },
      order: [['id', 'DESC']]
    });

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: 'Company types retrieved successfully',
      data
    });
  } catch (err) {
    console.error('Create company type error:', err);
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.listActive = async (req, res) => {
  try {
    const data = await CompanyType.findAll({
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
      message: 'Active company types retrieved successfully',
      data
    });
  } catch (err) {
    console.error('Create company type error:', err);
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
  
};

exports.update = async (req, res) => {
  try {
    const record = await CompanyType.findOne({
      where: { id: req.params.id, is_delete: false }
    });

    if (!record) {
      return res.status(404).json({ isSuccess: false, responseCode: 404, message: 'Company type not found' });
    }

    const { name } = req.body;

    if (name && name !== record.name) {
      const exists = await CompanyType.findOne({
        where: {
          name,
          id: { [Op.ne]: record.id },
          is_delete: false
        }
      });

      if (exists) {
        return res.status(409).json({ isSuccess: false, responseCode: 409, message: 'Name already exists' });
      }

      record.name = name;
    }

    await record.save();

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: 'Company type updated successfully',
      data: record
    });
  } catch (err) {
    console.error('Create company type error:', err);
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.toggleStatus = async (req, res) => {
  try {
    const record = await CompanyType.findOne({
      where: { id: req.params.id, is_delete: false }
    });

    if (!record) {
      return res.status(404).json({ isSuccess: false, responseCode: 404, message: 'Company type not found' });
    }

    record.is_active = !record.is_active;
    await record.save();

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: `Company type ${record.is_active ? 'activated' : 'deactivated'}`
    });
  } catch (err) {
    console.error('Create company type error:', err);
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.remove = async (req, res) => {
  try {
    const record = await CompanyType.findOne({
      where: { id: req.params.id, is_delete: false }
    });

    if (!record) {
      return res.status(404).json({ isSuccess: false, responseCode: 404, message: 'Company type not found' });
    }

    record.is_delete = true;
    record.is_active = false;
    await record.save();

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: 'Company type deleted successfully'
    });
  } catch (err) {
    console.error('Create company type error:', err);
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};
