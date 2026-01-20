const router = require('express').Router();
const controller = require('../controllers/rolePermission.controller');
const auth = require('../middlewares/auth.middleware');
const checkPermission = require('../middlewares/permission.middleware');
// Only SuperAdmin for now
router.post('/assign', auth(),checkPermission('permission.create'), controller.saveRolePermissions);
router.get('/:role_id', auth(),checkPermission('permission.view'), controller.getRolePermissions);

module.exports = router;