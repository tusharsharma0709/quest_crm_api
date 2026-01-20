const router = require('express').Router();
const c = require('../controllers/employmentStatus.controller');
const auth = require('../middlewares/auth.middleware');
const permit = require('../middlewares/permission.middleware');

router.post('/', auth(), permit('employmentStatus.create'), c.create);
router.get('/', auth(), permit('employmentStatus.view'), c.listAll);
router.get('/active', auth(), permit('employmentStatus.view'), c.listActive);
router.put('/:id', auth(), permit('employmentStatus.update'), c.update);
router.patch('/:id/status', auth(), permit('employmentStatus.update'), c.toggleStatus);
router.delete('/:id', auth(), permit('employmentStatus.delete'), c.remove);

module.exports = router;