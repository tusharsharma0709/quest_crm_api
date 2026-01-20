const router = require('express').Router();
const controller = require('../controllers/companyType.controller');
const permit = require('../middlewares/permission.middleware');
const auth = require('../middlewares/auth.middleware');

router.post('/', auth(), permit('company_type.create'), controller.create);
router.get('/', auth(), permit('company_type.view'), controller.listAll);
router.get('/active', auth(), controller.listActive);
router.put('/:id', auth(), permit('company_type.update'), controller.update);
router.patch('/:id/status', auth(), permit('company_type.update'), controller.toggleStatus);
router.delete('/:id', auth(), permit('company_type.delete'), controller.remove);

module.exports = router;