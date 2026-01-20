const router = require('express').Router();
const controller = require('../controllers/leadSource.controller');
const auth = require('../middlewares/auth.middleware');
const permit = require('../middlewares/permission.middleware');

router.post('/', auth(), permit('lead_source.create'), controller.create);
router.get('/', auth(), permit('lead_source.view'), controller.getAllLeadSource);
router.get('/active', auth(), controller.getActiveLeadSource);
router.put('/:id', auth(), permit('lead_source.update'), controller.update);
router.patch('/:id/status', auth(), permit('lead_source.update'), controller.toggleStatus);
router.delete('/:id', auth(), permit('lead_source.delete'), controller.remove);

module.exports = router;