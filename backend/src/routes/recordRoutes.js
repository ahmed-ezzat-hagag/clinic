const express = require('express');
const router = express.Router();
const recordController = require('../controllers/recordController');
const validate = require('../middleware/validate');
const { recordSchema } = require('../utils/validators/recordValidator');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');
const upload = require('../middleware/upload');

router.use(protect);
router.post('/', authorizeRoles('admin', 'doctor'), upload.array('files'), validate(recordSchema), recordController.createRecord);
router.get('/', authorizeRoles('admin', 'doctor', 'receptionist'), recordController.getRecords);
router.get('/:id', authorizeRoles('admin', 'doctor', 'receptionist'), recordController.getRecordById);
router.put('/:id', authorizeRoles('admin', 'doctor'), validate(recordSchema), recordController.updateRecord);
router.delete('/:id', authorizeRoles('admin'), recordController.deleteRecord);

module.exports = router;
