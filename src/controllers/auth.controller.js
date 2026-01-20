const { User } = require('../../models');
const { comparePassword } = require('../helpers/password.helper');
const { generateToken } = require('../helpers/jwt.helper');
const { response } = require('../app');
const bcrypt = require('bcrypt');

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ isSuccess: false, responseCode: 400,message: 'Email and password required' });
    }

    const user = await User.findOne({ where: { email } });

    if (!user) {
      return res.status(404).json({ isSuccess: false, responseCode: 404,message: 'Invalid credentials' });
    }

    if (!user.is_active) {
      return res.status(404).json({ isSuccess: false, responseCode: 404,message: 'Account is deactivated' });
    }

    if (user.is_delete) {
      return res.status(404).json({ isSuccess: false, responseCode: 404,message: 'Account is deleted' });
    }

    const isMatch = await comparePassword(password, user.password);

    if (!isMatch) {
      return res.status(404).json({isSuccess: false, responseCode: 404, message: 'Invalid credentials' });
    }

    const token = generateToken({
      id: user.id,
      role: user.role
    });

    return res.status(200).json({
      isSuccess: true,
      responseCode: 200,  
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        mobile: user.mobile,
        role: user.role
      }
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ isSuccess: false, responseCode: 500,message: 'Server error' });
  }
};

exports.profile = async (req, res) => {
  try {
    const { User } = require('../../models');

    const user = await User.findByPk(req.user.id, {
      attributes: { exclude: ['password'] }
    });
    return res.status(200).json({
        isSuccess: true,
        responseCode: 200,  
        message: 'Profile fetched successfully',
        user: user
    });
  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500,message: 'Server error' });
  }
};

exports.changePassword = async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;
    const { User } = require('../../models');

    const user = await User.findByPk(req.user.id);

    const match = await bcrypt.compare(oldPassword, user.password);
    if (!match) {
      return res.status(400).json({isSuccess: false, responseCode: 400, message: 'Old password incorrect' });
    }

    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();

    res.status(200).json({ isSuccess: true, responseCode: 200, message: 'Password changed successfully' });
  } catch (err) {
    res.status(500).json({ isSuccess: false, responseCode: 500, message: 'Server error' });
  }
};
