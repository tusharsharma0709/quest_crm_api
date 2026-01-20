const router = require('express').Router();
const controller = require('../controllers/taskType.controller');
const auth = require('../middlewares/auth.middleware');
const permit = require('../middlewares/permission.middleware');

router.post('/', auth(), permit('tasktype.create'), controller.create);
router.get('/', auth(), permit('tasktype.view'), controller.list);
router.put('/:id', auth(), permit('tasktype.update'), controller.update);
router.patch('/:id/status', auth(), permit('tasktype.status'), controller.toggleStatus);
router.delete('/:id', auth(), permit('tasktype.delete'), controller.remove);

module.exports = router;