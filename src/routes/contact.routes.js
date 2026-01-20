const router = require('express').Router();
const controller = require('../controllers/contact.controller');
const auth = require('../middlewares/auth.middleware');
const permit = require('../middlewares/permission.middleware');

router.post(
  '/',
  auth(),
  permit('contact.create'),
  controller.createContact
);

router.get(
  '/',
  auth(),
  permit('contact.view'),
  controller.listContacts
);

router.get(
  '/active',
  auth(),
  permit('contact.view'),
  controller.listActiveContacts
);

router.get(
  '/:id',
  auth(),
  permit('contact.view'),
  controller.getContactById
);

router.put(
  '/:id',
  auth(),
  permit('contact.update'),
  controller.updateContact
);

router.patch(
  '/:id/status',
  auth(),
  permit('contact.update'),
  controller.toggleContactStatus
);

router.delete(
  '/:id',
  auth(),
  permit('contact.delete'),
  controller.deleteContact
);

module.exports = router;