const router = require('express').Router();
const permissionController = require('../controllers/permission.controller');
const auth = require('../middlewares/auth.middleware');

// ONLY SuperAdmin
router.post('/', auth(), permissionController.createPermission);
router.get('/', auth(), permissionController.getPermissions);
router.patch('/:id/status', auth(), permissionController.togglePermissionStatus);
router.delete('/:id', auth(), permissionController.deletePermission);

module.exports = router;