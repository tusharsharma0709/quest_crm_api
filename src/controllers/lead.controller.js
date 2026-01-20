const { Lead, User, LeadSource, LeadStatus, Priority } = require('../../models');

exports.create = async (req, res) => {
  try {
    const {
      name, email, phone,
      lead_owner_id, lead_source_id,
      lead_status_id, priority_id, lead_value
    } = req.body;

    if (!name || !email || !phone || !lead_owner_id || !lead_source_id || !lead_status_id || !priority_id) {
      return res.status(400).json({ isSuccess: false, responseCode: 400, message: 'Missing required fields' });
    }

    const lead = await Lead.create({
      name,
      email,
      phone,
      lead_owner_id,
      lead_source_id,
      lead_status_id,
      priority_id,
      lead_value: lead_value || null
    });

    res.status(201).json({
      isSuccess: true,
      responseCode: 201,
      message: 'Lead created successfully',
      data: lead
    });

  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.getAllLeads = async (req, res) => {
  try {
    const leads = await Lead.findAll({
      where: { is_delete: false },
      include: [
        { model: User, as: 'owner', attributes: ['id', 'name'] },
        { model: LeadSource, as: 'source', attributes: ['id', 'name'] },
        { model: LeadStatus, as: 'status', attributes: ['id', 'name', 'color'] },
        { model: Priority, as: 'priority', attributes: ['id', 'name', 'color'] }
      ],
      order: [['id', 'DESC']]
    });

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      data: leads,
      message: 'Leads retrieved successfully'
    });
  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.getActiveLeads = async (req, res) => {
  try {
    const leads = await Lead.findAll({
      where: {
        is_active: true,
        is_delete: false
      },
      include: [
        { model: User, as: 'owner', attributes: ['id', 'name'] },
        { model: LeadSource, as: 'source', attributes: ['id', 'name'] },
        { model: LeadStatus, as: 'status', attributes: ['id', 'name', 'color'] },
        { model: Priority, as: 'priority', attributes: ['id', 'name', 'color'] }
      ],
      order: [['id', 'DESC']]
    });

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      data: leads,
      message: 'Active leads retrieved successfully'
    });
  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.update = async (req, res) => {
  try {
    const lead = await Lead.findByPk(req.params.id);

    if (!lead || lead.is_delete) {
      return res.status(404).json({ isSuccess: false, responseCode: 404, message: 'Lead not found' });
    }

    Object.assign(lead, req.body);
    await lead.save();

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: 'Lead updated successfully',
      data: lead
    });

  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.toggleStatus = async (req, res) => {
  try {
    const lead = await Lead.findByPk(req.params.id);

    if (!lead || lead.is_delete) {
      return res.status(404).json({ isSuccess: false, responseCode: 404, message: 'Lead not found' });
    }

    lead.is_active = !lead.is_active;
    await lead.save();

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: `Lead ${lead.is_active ? 'activated' : 'deactivated'}`
    });
  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
  
};

exports.remove = async (req, res) => {
  try {
    const lead = await Lead.findByPk(req.params.id);

    if (!lead || lead.is_delete) {
      return res.status(404).json({ isSuccess: false, responseCode: 404, message: 'Lead not found' });
    }

    lead.is_delete = true;
    lead.is_active = false;
    await lead.save();

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: 'Lead deleted successfully'
    });
  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};