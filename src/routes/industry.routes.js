const router = require('express').Router();
const controller = require('../controllers/industry.controller');
const permit = require('../middlewares/permission.middleware');
const auth = require('../middlewares/auth.middleware');

router.post('/', auth(), permit('industry.create'), controller.create);
router.get('/', auth(), permit('industry.view'), controller.listAll);
router.get('/active', auth(), controller.listActive);
router.put('/:id', auth(), permit('industry.update'), controller.update);
router.patch('/:id/status', auth(), permit('industry.update'), controller.toggleStatus);
router.delete('/:id', auth(), permit('industry.delete'), controller.remove);
module.exports = router;