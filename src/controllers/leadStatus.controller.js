const { LeadStatus } = require('../../models');

exports.create = async (req, res) => {
  try {
    const { name, color } = req.body;

    if (!name || !color) {
      return res.status(400).json({
        isSuccess: false,
        responseCode: 400,
        message: 'Name and color are required'
      });
    }

    const exists = await LeadStatus.findOne({
      where: { name, is_delete: false }
    });

    if (exists) {
      return res.status(409).json({
        isSuccess: false,
        responseCode: 409,
        message: 'Lead status already exists'
      });
    }

    const status = await LeadStatus.create({ name, color });

    res.status(201).json({
      isSuccess: true,
      responseCode: 201,
      message: 'Lead status created successfully',
      data: status
    });
  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.getAllLeadStatus = async (req, res) => {
  try{
    const statuses = await LeadStatus.findAll({
      where: { is_delete: false },
      order: [['created_at', 'DESC']]
    });

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: 'Lead statuses retrieved successfully',
      data: statuses
    });
  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
  
};
exports.getActiveLeadStatus = async (req, res) => {
  try{
    const statuses = await LeadStatus.findAll({
      where: {
        is_active: true,
        is_delete: false
      },
      attributes: ['id', 'name'],
      order: [['name', 'DESC']]
    });

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: 'Active lead statuses retrieved successfully',
      data: statuses
    });
  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
  
};

exports.update = async (req, res) => {
  try {
    const status = await LeadStatus.findByPk(req.params.id);

    if (!status || status.is_delete) {
      return res.status(404).json({
        isSuccess: false,
        responseCode: 404,
        message: 'Lead status not found'
      });
    }

    const { name, color } = req.body;

    if (name) status.name = name;
    if (color) status.color = color;

    await status.save();

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: 'Lead status updated successfully',
      data: status
    });
  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.toggleStatus = async (req, res) => {
  try {
    const status = await LeadStatus.findByPk(req.params.id);

    if (!status || status.is_delete) {
      return res.status(404).json({
        isSuccess: false,
        responseCode: 404,
        message: 'Lead status not found'
      });
    }

    status.is_active = !status.is_active;
    await status.save();

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: `Lead status ${status.is_active ? 'activated' : 'deactivated'}`
    });
  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.remove = async (req, res) => {
  try {
    const status = await LeadStatus.findByPk(req.params.id);

    if (!status || status.is_delete) {
      return res.status(404).json({
        isSuccess: false,
        responseCode: 404,
        message: 'Lead status not found'
      });
    }

    status.is_delete = true;
    status.is_active = false;
    await status.save();

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: 'Lead status deleted successfully'
    });
  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};