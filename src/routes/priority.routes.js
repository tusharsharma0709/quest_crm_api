const router = require('express').Router();
const controller = require('../controllers/priority.controller');
const auth = require('../middlewares/auth.middleware');
const permit = require('../middlewares/permission.middleware');

router.post('/', auth(), permit('priority.create'), controller.create);
router.get('/', auth(), permit('priority.view'), controller.getAllPriorities);
router.get('/active', auth(), controller.getActivePriorities);
router.put('/:id', auth(), permit('priority.update'), controller.update);
router.patch('/:id/status', auth(), permit('priority.update'), controller.toggleStatus);
router.delete('/:id', auth(), permit('priority.delete'), controller.remove);

module.exports = router;