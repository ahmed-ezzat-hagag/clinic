const express = require('express');
const router = express.Router();

const controller = require('../controllers/doctorController');
const validate = require('../middleware/validate');
const { createDoctorSchema, updateDoctorSchema } = require('../utils/validators/doctorValidator');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

router.use(protect);
router.post('/', authorizeRoles('admin', 'receptionist'), validate(createDoctorSchema), controller.createDoctor);
router.get('/', authorizeRoles('admin', 'doctor', 'receptionist', 'patient'), controller.getDoctors);
router.get('/:id', authorizeRoles('admin', 'doctor', 'receptionist', 'patient'), controller.getDoctorById);
router.put('/:id', authorizeRoles('admin', 'receptionist'), validate(updateDoctorSchema), controller.updateDoctor);
router.delete('/:id', authorizeRoles('admin'), controller.deleteDoctor);

module.exports = router;
