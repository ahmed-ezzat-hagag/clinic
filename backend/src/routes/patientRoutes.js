const express = require('express');
const router = express.Router();
const patientController = require('../controllers/patientController');
const validate = require('../middleware/validate');
const { patientSchema, updatePatientSchema } = require('../utils/validators/patientValidator');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

router.use(protect);
router.post('/', authorizeRoles('admin', 'receptionist'), validate(patientSchema), patientController.createPatient);
router.get('/', authorizeRoles('admin', 'doctor', 'receptionist'), patientController.getPatients);
router.get('/:id', authorizeRoles('admin', 'doctor', 'receptionist', 'patient'), patientController.getPatientById);
router.put('/:id', authorizeRoles('admin', 'receptionist'), validate(updatePatientSchema), patientController.updatePatient);
router.delete('/:id', authorizeRoles('admin'), patientController.deletePatient);

module.exports = router;
