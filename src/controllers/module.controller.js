const { response } = require('express');
const { Module } = require('../../models');

exports.createModule = async (req, res) => {
  try {
    const { name, description } = req.body;

    if (!name) {
      return res.status(400).json({ responseCode: 400, isSuccess: false, message: 'Module name is required' });
    }
    
    const exists = await Module.findOne({
      where: { name, is_delete: false }
    });
    if (exists) {
      return res.status(409).json({ responseCode: 409, isSuccess: false, message: 'Module already exists' });
    }

    const module = await Module.create({ name, description });

    res.status(201).json({
      responseCode: 201,
      isSuccess: true,
      message: 'Module created successfully',
      module
    });
  } catch (error) {
    res.status(500).json({ responseCode: 500, isSuccess: false, message: 'Server error' });
  }
};

exports.getModules = async (req, res) => {
  try {
    const modules = await Module.findAll({
      where: { is_delete: false },
      order: [['created_at', 'DESC']]
    });

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: 'Modules retrieved successfully',
      data: modules
    });
  } catch {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.getActiveModules = async (req, res) => {
  try {
    const modules = await Module.findAll({
      where: { is_active: true, is_delete: false },
      attributes: ['id', 'name'],
      order: [['name', 'DESC']]
    });

    res.status(200).json({ responseCode: 200, isSuccess: true, data: modules });
  } catch {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};

exports.updateModule = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description } = req.body;
    const module = await Module.findOne({
      where: { id, is_delete: false }
    });
    if (!module) {
      return res.status(404).json({ responseCode: 404, isSuccess: false, message: 'Module not found' });
    }

    if (name) module.name = name;
    if (description !== undefined) module.description = description;

    await module.save();

    res.status(200).json({
      responseCode: 200,
      isSuccess: true,
      message: 'Module updated successfully',
      module
    });
  } catch (error) {
    res.status(500).json({ responseCode: 500, isSuccess: false, message: 'Server error' });
  }
};

exports.toggleModuleStatus = async (req, res) => {
  try {
    const module = await Module.findOne({
      where: { id: req.params.id, is_delete: false }
    });

    if (!module) {
      return res.status(404).json({isSuccess: false, responseCode: 404, message: 'Module not found' });
    }

    module.is_active = !module.is_active;
    await module.save();

    res.status(200).json({
      responseCode: 200,
      isSuccess: true,
      message: `Module ${module.is_active ? 'activated' : 'deactivated'}`
    });
  } catch (error) {
    res.status(500).json({ responseCode: 500, isSuccess: false, message: 'Server error' });
  }
};


exports.deleteModule = async (req, res) => {
  try {
    const module = await Module.findOne({
      where: { id: req.params.id, is_delete: false }
    });

    if (!module) {
      return res.status(404).json({isSuccess: false, responseCode: 404, message: 'Module not found' });
    }

    module.is_delete = true;
    module.is_active = false;
    await module.save();

    res.status(200).json({ responseCode: 200, isSuccess: true, message: 'Module deleted successfully' });
  } catch (error) {
    res.status(500).json({ responseCode: 500, isSuccess: false, message: 'Server error' });
  }
};