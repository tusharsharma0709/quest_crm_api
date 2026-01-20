const router = require('express').Router();
const controller = require('../controllers/department.controller');
const auth = require('../middlewares/auth.middleware');
const permit = require('../middlewares/permission.middleware');

router.post('/', auth(), permit('department.create'), controller.create);
router.get('/', auth(), permit('department.view'), controller.listAll);
router.get('/active', auth(), controller.listActive);
router.put('/:id', auth(), permit('department.update'), controller.update);
router.patch('/:id/status', auth(), permit('department.update'), controller.toggleActive);
router.delete('/:id', auth(), permit('department.delete'), controller.remove);

module.exports = router;