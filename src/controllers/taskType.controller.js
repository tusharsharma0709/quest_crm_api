const { TaskType } = require('../../models');

exports.create = async (req, res) => {
  try {
    if (!req.body.name) {
      return res.status(400).json({ isSuccess: false, responseCode: 400, message: 'Name is required' });
    }

    const exists = await TaskType.findOne({ where: { name: req.body.name } });
    if (exists) {
      return res.status(409).json({ isSuccess: false, responseCode: 409, message: 'Task type already exists' });
    }

    const type = await TaskType.create({ name: req.body.name });

    res.status(201).json({ isSuccess: true, responseCode: 201, message: 'Task type created', Type: type });
  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.list = async (req, res) => {
    try {
      const data = await TaskType.findAll({ order: [['created_at', 'DESC']] });
      res.status(200).json({ isSuccess: true, responseCode: 200, message: 'Task types retrieved', AllType: data });
    } catch (err) {
      res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
    }
};

exports.update = async (req, res) => {
  try{
    const record = await TaskType.findByPk(req.params.id);
    if (!record) return res.status(404).json({ isSuccess: false, responseCode: 404, message: 'Not found' });

    if (req.body.name) record.name = req.body.name;
    await record.save();

    res.json({ isSuccess: true, responseCode: 200, message: 'Updated successfully' });
  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.toggleStatus = async (req, res) => {
  try{
    const record = await TaskType.findByPk(req.params.id);
    if (!record) return res.status(404).json({ isSuccess: false, responseCode: 404, message: 'Not found' });

    record.is_active = !record.is_active;
    await record.save();

    res.status(200).json({ isSuccess: true, responseCode: 200, message: 'Status updated', is_active: record.is_active });
  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  } 
  
};

exports.remove = async (req, res) => {
  try{
    const record = await TaskType.findByPk(req.params.id);
    if (!record) return res.status(404).json({ isSuccess: false, responseCode: 404, message: 'Not found' });

    await record.destroy();
    res.status(200).json({ isSuccess: true, responseCode: 200, message: 'Deleted successfully' });
  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  } 
  
};