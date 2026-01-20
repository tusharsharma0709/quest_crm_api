const router = require('express').Router();
const controller = require('../controllers/contactStage.controller');
const permit = require('../middlewares/permission.middleware');
const auth = require('../middlewares/auth.middleware');

router.post('/', auth(), permit('contact_stage.create'), controller.create);
router.get('/', auth(), permit('contact_stage.view'), controller.listAll);
router.get('/active', auth(), controller.listActive);
router.put('/:id', auth(), permit('contact_stage.update'), controller.update);
router.patch('/:id/status', auth(), permit('contact_stage.update'), controller.toggleStatus);
router.delete('/:id', auth(), permit('contact_stage.delete'), controller.remove);

module.exports = router;