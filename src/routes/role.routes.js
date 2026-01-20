const router = require('express').Router();
const roleController = require('../controllers/role.controller');
const auth = require('../middlewares/auth.middleware');
const checkPermission = require('../middlewares/permission.middleware');

router.post(
  '/',
  auth(),
  checkPermission('roles.create'),
  roleController.createRole
);

router.get(
  '/active',
  auth(),
  checkPermission('roles.view'),
  roleController.getActiveRoles
);

router.get(
  '/',
  auth(),
  checkPermission('roles.view'),
  roleController.getRoles
);

router.put(
  '/:id',
  auth(),
  checkPermission('roles.update'),
  roleController.updateRole
);

router.patch(
  '/:id/status',
  auth(),
  checkPermission('roles.update'),
  roleController.toggleRoleStatus
);

router.delete(
  '/:id',
  auth(),
  checkPermission('roles.delete'),
  roleController.deleteRole
);

module.exports = router;