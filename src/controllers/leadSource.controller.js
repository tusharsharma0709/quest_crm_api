const { response } = require('express');
const { LeadSource } = require('../../models');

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

    const exists = await LeadSource.findOne({
      where: { name, is_delete: false }
    });

    if (exists) {
      return res.status(409).json({
        isSuccess: false,
        responseCode: 409,
        message: 'Lead source already exists'
      });
    }

    const source = await LeadSource.create({ name });

    res.status(201).json({
      isSuccess: true,
      responseCode: 201,
      message: 'Lead source created successfully',
      data: source
    });
  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.getAllLeadSource = async (req, res) => {
  try {
    const sources = await LeadSource.findAll({
      where: { is_delete: false },
      order: [['created_at', 'DESC']]
    });

    res.status(200).json({
      isSuccess: true,
      message: 'Lead sources retrieved successfully',
      responseCode: 200,
      data: sources
    });
  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.getActiveLeadSource = async (req, res) => {
  try {
    const sources = await LeadSource.findAll({
      where: {
        is_active: true,
        is_delete: false
      },
      attributes: ['id', 'name'],
      order: [['name', 'DESC']]
    });

    res.status(200).json({
      isSuccess: true,
      message: 'Active lead sources retrieved successfully',
      responseCode: 200,
      data: sources
    });
  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.update = async (req, res) => {
  try {
    const source = await LeadSource.findByPk(req.params.id);

    if (!source || source.is_delete) {
      return res.status(404).json({
        isSuccess: false,
        responseCode: 404,
        message: 'Lead source not found'
      });
    }

    const { name } = req.body;
    if (name) source.name = name;

    await source.save();

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: 'Lead source updated successfully',
      data: source
    });
  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.toggleStatus = async (req, res) => {
  try {
    const source = await LeadSource.findByPk(req.params.id);

    if (!source || source.is_delete) {
      return res.status(404).json({
        isSuccess: false,
        responseCode: 404,
        message: 'Lead source not found'
      });
    }

    source.is_active = !source.is_active;
    await source.save();

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: `Lead source ${source.is_active ? 'activated' : 'deactivated'}`
    });
  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.remove = async (req, res) => {
  try {
    const source = await LeadSource.findByPk(req.params.id);

    if (!source || source.is_delete) {
      return res.status(404).json({
        isSuccess: false,
        responseCode: 404,
        message: 'Lead source not found'
      });
    }

    source.is_delete = true;
    source.is_active = false;
    await source.save();

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: 'Lead source deleted successfully'
    });
  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};