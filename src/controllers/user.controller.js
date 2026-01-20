const { User, Role } = require('../../models');
const bcrypt = require('bcrypt');
const { Op } = require('sequelize');

exports.createUser = async (req, res) => {
  try {
    const { name, email, mobile, password, role_id } = req.body;

    if (!name || !email || !mobile || !password || !role_id) {
      return res.status(400).json({
        isSuccess: false,
        responseCode: 400,
        message: 'All fields are required'
      });
    }

    const role = await Role.findByPk(role_id);
    if (!role || !role.is_active) {
      return res.status(400).json({
        isSuccess: false,
        responseCode: 400,
        message: 'Invalid role'
      });
    }

    if (await User.findOne({ where: { email } })) {
      return res.status(409).json({
        isSuccess: false,
        responseCode: 409,
        message: 'Email already exists'
      });
    }

    if (await User.findOne({ where: { mobile } })) {
      return res.status(409).json({
        isSuccess: false,
        responseCode: 409,
        message: 'Mobile already exists'
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      mobile,
      password: hashedPassword,
      role_id,
      is_active: true,
      is_delete: false
    });

    res.status(201).json({
      isSuccess: true,
      responseCode: 201,
      message: 'User created successfully',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        mobile: user.mobile,
        role_id: user.role_id
      }
    });

  } catch (error) {
    console.error('Create user error:', error);
    res.status(500).json({
      isSuccess: false,
      responseCode: 500,
      message: 'Internal server error'
    });
  }
};

exports.getUsers = async (req, res) => {
  try {
    let { page = 1, limit = 10 } = req.query;
    page = parseInt(page);
    limit = parseInt(limit);

    const offset = (page - 1) * limit;

    const where = {
      is_delete: false,
      id: { [Op.ne]: req.user.id }
    };

    const { rows, count } = await User.findAndCountAll({
      where,
      attributes: { exclude: ['password'] },
      include: [
        {
          model: Role,
          as: 'role',
          attributes: ['id', 'name']
        }
      ],
      limit,
      offset,
      order: [['id', 'DESC']]
    });

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      total: count,
      page,
      limit,
      users: rows
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      isSuccess: false,
      responseCode: 500,
      message: 'Server error'
    });
  }
};

exports.getActiveUser = async (req, res) => {
  try {
    const data = await User.findAll({
      where: {
        is_active: true,
        is_delete: false
      },
      attributes: ['id', 'name'],
      order: [['id', 'DESC']]
    });

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: 'Active user retrieved successfully',
      data
    });
  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
  
};

exports.toggleUserStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { is_active } = req.body;

    if (typeof is_active !== 'boolean') {
      return res.status(400).json({
        isSuccess: false,
        responseCode: 400,
        message: 'is_active must be boolean'
      });
    }

    if (parseInt(id) === req.user.id) {
      return res.status(400).json({
        isSuccess: false,
        responseCode: 400,
        message: 'You cannot change your own status'
      });
    }

    const user = await User.findByPk(id);
    if (!user) {
      return res.status(404).json({
        isSuccess: false,
        responseCode: 404,
        message: 'User not found'
      });
    }

    user.is_active = is_active;
    await user.save();

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: `User ${is_active ? 'activated' : 'deactivated'}`
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      isSuccess: false,
      responseCode: 500,
      message: 'Server error'
    });
  }
};

exports.softDeleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    if (parseInt(id) === req.user.id) {
      return res.status(400).json({
        isSuccess: false,
        responseCode: 400,
        message: 'You cannot delete your own account'
      });
    }

    const user = await User.findByPk(id);
    if (!user || user.is_delete) {
      return res.status(404).json({
        isSuccess: false,
        responseCode: 404,
        message: 'User not found'
      });
    }

    user.is_delete = true;
    user.is_active = false;
    await user.save();

    res.status(200).json({
      isSuccess: true,
      responseCode: 200,
      message: 'User deleted successfully'
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      isSuccess: false,
      responseCode: 500,
      message: 'Server error'
    });
  }
};