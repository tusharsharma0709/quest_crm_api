const router = require('express').Router();
const moduleController = require('../controllers/module.controller');
const auth = require('../middlewares/auth.middleware');

router.post('/', auth(), moduleController.createModule);
router.get('/', auth(),moduleController.getModules);
router.get('/active', auth(),moduleController.getActiveModules);
router.put('/:id', auth(),moduleController.updateModule);
router.patch('/:id/status', auth(),moduleController.toggleModuleStatus);
router.delete('/:id', auth(),moduleController.deleteModule);

module.exports = router;