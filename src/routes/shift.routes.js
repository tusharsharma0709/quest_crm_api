const router = require('express').Router();
const c = require('../controllers/shift.controller');
const auth = require('../middlewares/auth.middleware');
const permit = require('../middlewares/permission.middleware');

router.post('/', auth(), permit('shift.create'), c.create);
router.get('/', auth(), permit('shift.view'), c.listAll);
router.get('/active', auth(), permit('shift.view'), c.listActive);
router.put('/:id', auth(), permit('shift.update'), c.update);
router.patch('/:id/status', auth(), permit('shift.update'), c.toggleStatus);
router.delete('/:id', auth(), permit('shift.delete'), c.remove);

module.exports = router;