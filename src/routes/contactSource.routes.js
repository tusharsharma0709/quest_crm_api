const router = require('express').Router();
const controller = require('../controllers/contactSource.controller');
const permit = require('../middlewares/permission.middleware');
const auth = require('../middlewares/auth.middleware');

router.post('/', auth(), permit('contact_source.create'), controller.create);
router.get('/', auth(), permit('contact_source.view'), controller.listAll);
router.get('/active', auth(), controller.listActive);
router.put('/:id', auth(), permit('contact_source.update'), controller.update);
router.patch('/:id/status', auth(), permit('contact_source.update'), controller.toggleStatus);
router.delete('/:id', auth(), permit('contact_source.delete'), controller.remove);

module.exports = router;