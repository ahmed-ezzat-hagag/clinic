const express = require('express');
const router = express.Router();
const billingController = require('../controllers/billingController');
const validate = require('../middleware/validate');
const { invoiceSchema } = require('../utils/validators/invoiceValidator');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

router.use(protect);
router.post('/', authorizeRoles('admin', 'receptionist'), validate(invoiceSchema), billingController.createInvoice);
router.get('/', authorizeRoles('admin', 'doctor', 'receptionist'), billingController.getInvoices);
router.get('/:id', authorizeRoles('admin', 'doctor', 'receptionist'), billingController.getInvoiceById);
router.put('/:id', authorizeRoles('admin', 'receptionist'), billingController.updateInvoice);
router.post('/:id/pay', authorizeRoles('admin', 'receptionist'), billingController.payInvoice);
router.get('/:id/pdf', authorizeRoles('admin', 'doctor', 'receptionist'), billingController.downloadPdf);

module.exports = router;
