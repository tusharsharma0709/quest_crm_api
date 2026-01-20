const router = require('express').Router();
const userController = require('../controllers/user.controller');
const auth = require('../middlewares/auth.middleware');
const checkPermission = require('../middlewares/permission.middleware');

// CREATE USER
router.post(
  '/',
  auth(),
  checkPermission('users.create'),
  userController.createUser
);

// GET USERS LIST
router.get(
  '/',
  auth(),
  checkPermission('users.view'),
  userController.getUsers
);

router.get(
  '/active',
  auth(),
  checkPermission('users.view'),
  userController.getActiveUser
);

// ACTIVATE / DEACTIVATE USER
router.patch(
  '/:id/status',
  auth(),
  checkPermission('users.update'),
  userController.toggleUserStatus
);

// SOFT DELETE USER
router.patch(
  '/:id/delete',
  auth(),
  checkPermission('users.delete'),
  userController.softDeleteUser
);

module.exports = router;