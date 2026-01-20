const { ContactSource } = require('../../models');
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

    const exists = await ContactSource.findOne({
      where: { name, is_delete: false }
    });

    if (exists) {
      return res.status(409).json({
        isSuccess: false,
        responseCode: 409,
        message: 'Contact source already exists'
      });
    }

    const source = await ContactSource.create({ name });

    res.status(201).json({
      isSuccess: true,
      responseCode: 201,
      message: 'Contact source created successfully',
      data: source
    });

  } catch (err) {
    console.error('Create contact source error:', err);
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.listAll = async (req, res) => {
  try {
    const sources = await ContactSource.findAll({
      where: { is_delete: false },
      order: [['id', 'DESC']]
    });

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: 'Contact sources retrieved successfully',
      data: sources
    });
  } catch (err) {
    console.error('Create contact source error:', err);
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.listActive = async (req, res) => {
  try {
    const sources = await ContactSource.findAll({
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
      message: 'Active contact sources retrieved successfully',
      data: sources
    });
  } catch (err) {
    console.error('Create contact source error:', err);
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
  
};

exports.update = async (req, res) => {
  try {
    const source = await ContactSource.findOne({
      where: { id: req.params.id, is_delete: false }
    });

    if (!source) {
      return res.status(404).json({
        isSuccess: false,
        responseCode: 404,
        message: 'Contact source not found'
      });
    }

    const { name } = req.body;

    if (name && name !== source.name) {
      const exists = await ContactSource.findOne({
        where: {
          name,
          id: { [Op.ne]: source.id },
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

      source.name = name;
    }

    await source.save();

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: 'Contact source updated successfully',
      data: source
    });
  } catch (err) {
    console.error('Create contact source error:', err);
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.toggleStatus = async (req, res) => {
  try {
    const source = await ContactSource.findOne({
      where: { id: req.params.id, is_delete: false }
    });

    if (!source) {
      return res.status(404).json({
        isSuccess: false,
        responseCode: 404,
        message: 'Contact source not found'
      });
    }

    source.is_active = !source.is_active;
    await source.save();

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: `Contact source ${source.is_active ? 'activated' : 'deactivated'}`
    });
  } catch (err) {
    console.error('Create contact source error:', err);
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.remove = async (req, res) => {
  try {
    const source = await ContactSource.findOne({
      where: { id: req.params.id, is_delete: false }
    });

    if (!source) {
      return res.status(404).json({
        isSuccess: false,
        responseCode: 404,
        message: 'Contact source not found'
      });
    }

    source.is_delete = true;
    source.is_active = false;
    await source.save();

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: 'Contact source deleted successfully'
    });
  } catch (err) {
    console.error('Create contact source error:', err);
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};