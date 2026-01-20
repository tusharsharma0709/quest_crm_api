const { ContactStage } = require('../../models');
const { Op } = require('sequelize');

exports.create = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ isSuccess: false, responseCode: 400, message: 'Name is required' });
    }

    const exists = await ContactStage.findOne({
      where: { name, is_delete: false }
    });

    if (exists) {
      return res.status(409).json({ isSuccess: false, responseCode: 409, message: 'Stage already exists' });
    }

    const stage = await ContactStage.create({ name });

    res.status(201).json({
      isSuccess: true,
      responseCode: 201,
      message: 'Contact stage created successfully',
      data: stage
    });

  } catch (err) {
    console.error('Create contact stage error:', err);
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.listAll = async (req, res) => {
  try {
    const stages = await ContactStage.findAll({
      where: { is_delete: false },
      order: [['id', 'DESC']]
    });

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: 'Contact stages retrieved successfully',
      data: stages,
    });
  } catch (err) {
    console.error('Create contact stage error:', err);
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.listActive = async (req, res) => {
  try {
    const stages = await ContactStage.findAll({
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
      message: 'Active contact stages retrieved successfully',
      data: stages
    });
  } catch (err) {
    console.error('Create contact stage error:', err);
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.update = async (req, res) => {
  try {
    const stage = await ContactStage.findOne({
      where: { id: req.params.id, is_delete: false }
    });

    if (!stage) {
      return res.status(404).json({ isSuccess: false, responseCode: 404, message: 'Stage not found' });
    }

    const { name } = req.body;

    if (name && name !== stage.name) {
      const exists = await ContactStage.findOne({
        where: {
          name,
          id: { [Op.ne]: stage.id },
          is_delete: false
        }
      });

      if (exists) {
        return res.status(409).json({ isSuccess: false, responseCode: 409, message: 'Name already exists' });
      }

      stage.name = name;
    }

    await stage.save();

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: 'Contact stage updated successfully',
      data: stage
    });
  } catch (err) {
    console.error('Create contact stage error:', err);
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.toggleStatus = async (req, res) => {
  try {
    const stage = await ContactStage.findOne({
      where: { id: req.params.id, is_delete: false }
    });

    if (!stage) {
      return res.status(404).json({ isSuccess: false, responseCode: 404, message: 'Stage not found' });
    }

    stage.is_active = !stage.is_active;
    await stage.save();

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: `Contact stage ${stage.is_active ? 'activated' : 'deactivated'}`
    });
  } catch (err) {
    console.error('Create contact stage error:', err);
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.remove = async (req, res) => {
  try {
    const stage = await ContactStage.findOne({
      where: { id: req.params.id, is_delete: false }
    });

    if (!stage) {
      return res.status(404).json({ isSuccess: false, responseCode: 404, message: 'Stage not found' });
    }

    stage.is_delete = true;
    stage.is_active = false;
    await stage.save();

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: 'Contact stage deleted successfully'
    });
  } catch (err) {
    console.error('Create contact stage error:', err);
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};