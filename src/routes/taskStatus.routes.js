const router = require('express').Router();
const controller = require('../controllers/taskStatus.controller');
const auth = require('../middlewares/auth.middleware');
const permit = require('../middlewares/permission.middleware');

router.post('/', auth(), permit('taskstatus.create'), controller.create);
router.get('/', auth(), permit('taskstatus.view'), controller.list);
router.put('/:id', auth(), permit('taskstatus.update'), controller.update);
router.patch('/:id/status', auth(), permit('taskstatus.status'), controller.toggleStatus);
router.delete('/:id', auth(), permit('taskstatus.delete'), controller.remove);

module.exports = router;