const router = require('express').Router();
const controller = require('../controllers/leadStatus.controller');
const auth = require('../middlewares/auth.middleware');
const permit = require('../middlewares/permission.middleware');

router.post('/', auth(), permit('lead_status.create'), controller.create);
router.get('/', auth(), permit('lead_status.view'), controller.getAllLeadStatus);
router.get('/active', auth(), controller.getActiveLeadStatus);
router.put('/:id', auth(), permit('lead_status.update'), controller.update);
router.patch('/:id/status', auth(), permit('lead_status.update'), controller.toggleStatus);
router.delete('/:id', auth(), permit('lead_status.delete'), controller.remove);

module.exports = router;