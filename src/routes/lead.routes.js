const router = require('express').Router();
const c = require('../controllers/lead.controller');
const auth = require('../middlewares/auth.middleware');
const permit = require('../middlewares/permission.middleware');

router.post('/', auth(), permit('leads.create'), c.create);
router.get('/', auth(), permit('leads.view'), c.getAllLeads);
router.get('/active', auth(), c.getActiveLeads);
router.put('/:id', auth(), permit('leads.update'), c.update);
router.patch('/:id/status', auth(), permit('leads.update'), c.toggleStatus);
router.delete('/:id', auth(), permit('leads.delete'), c.remove);

module.exports = router;