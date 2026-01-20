const jwt = require('jsonwebtoken');
const { User, Role, RolePermission, Module } = require('../../models');

module.exports = () => {
  return async (req, res, next) => {
    try {
      const authHeader = req.headers.authorization;
      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
          isSuccess: false,
          responseCode: 401,
          message: 'Unauthorized'
        });
      }

      const token = authHeader.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // 🔹 STEP 1: Fetch user
      const user = await User.findByPk(decoded.id);

      if (!user || user.is_delete || !user.is_active) {
        return res.status(403).json({
          isSuccess: false,
          responseCode: 403,
          message: 'Account disabled'
        });
      }

      // 🔥 STEP 2: SUPER ADMIN BYPASS
      if (user.is_system_admin) {
        req.user = {
          id: user.id,
          role_id: user.role_id,
          permissions: ['*']
        };
        return next();
      }

      // 🔹 STEP 3: Load role permissions (NEW WAY)
      const rolePermissions = await RolePermission.findAll({
        where: {
          role_id: user.role_id,
          is_active: true,
          is_delete: false
        },
        include: [{
          model: Module,
          as: 'module',
          attributes: ['name']
        }]
      });

      const permissions = [];

      rolePermissions.forEach(rp => {
        const moduleName = rp.module.name
          .toLowerCase()
          .replace(/\s+/g, '_')
          .replace(/[^a-z0-9_]/g, '');

        if (rp.can_read)   permissions.push(`${moduleName}.view`);
        if (rp.can_create) permissions.push(`${moduleName}.create`);
        if (rp.can_update) permissions.push(`${moduleName}.update`);
        if (rp.can_delete) permissions.push(`${moduleName}.delete`);
      });

      req.user = {
        id: user.id,
        role_id: user.role_id,
        permissions
      };

      next();

    } catch (error) {
      console.error('Auth error:', error);
      return res.status(401).json({
        isSuccess: false,
        responseCode: 401,
        message: 'Invalid or expired token'
      });
    }
  };
};