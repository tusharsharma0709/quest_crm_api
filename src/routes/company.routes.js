const router = require('express').Router();
const controller = require('../controllers/company.controller');
const permit = require('../middlewares/permission.middleware');
const auth = require('../middlewares/auth.middleware');

router.post('/', auth(), permit('company.create'), controller.createCompany);
router.get('/', auth(), permit('company.view'), controller.listCompanies);
router.get('/active', auth(), permit('company.view'), controller.listActiveCompanies);
router.get('/:id', auth(), permit('company.view'), controller.getCompanyById);
router.put('/:id', auth(), permit('company.update'), controller.updateCompany);
router.patch('/:id/status', auth(), permit('company.update'), controller.toggleCompanyStatus);
router.delete('/:id', auth(), permit('company.delete'), controller.deleteCompany);

module.exports = router;