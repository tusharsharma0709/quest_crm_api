const router = require('express').Router();
const c = require('../controllers/designation.controller');
const auth = require('../middlewares/auth.middleware');
const permit = require('../middlewares/permission.middleware');

router.post('/', auth(), permit('designation.create'), c.create);
router.get('/', auth(), permit('designation.view'), c.listAll);
router.get('/active', auth(), permit('designation.view'), c.listActive);
router.put('/:id', auth(), permit('designation.update'), c.update);
router.patch('/:id/status', auth(), permit('designation.update'), c.toggleStatus);
router.delete('/:id', auth(), permit('designation.delete'), c.remove);

module.exports = router;