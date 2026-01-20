const router = require('express').Router();
const authController = require('../controllers/auth.controller');
const auth = require('../middlewares/auth.middleware');

router.post('/login', authController.login);
router.get('/profile', auth(), authController.profile);
router.patch('/change-password', auth(), authController.changePassword);

module.exports = router;