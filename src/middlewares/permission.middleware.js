module.exports = (permission) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ isSuccess: false, responseCode: 401, message: 'Unauthorized' });
    }

    // 🔥 SuperAdmin bypass
    if (req.user.permissions.includes('*')) {
      return next();
    }

    if (!req.user.permissions.includes(permission)) {
      return res.status(403).json({
        isSuccess: false,
        responseCode: 403,
        message: 'Permission denied'
      });
    }

    next();
  };
};
