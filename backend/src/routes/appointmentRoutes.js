const express = require('express');
const router = express.Router();
const appointmentController = require('../controllers/appointmentController');
const validate = require('../middleware/validate');
const { appointmentSchema, updateAppointmentSchema } = require('../utils/validators/appointmentValidator');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

router.use(protect);
router.post('/', authorizeRoles('admin', 'doctor', 'receptionist', 'patient'), validate(appointmentSchema), appointmentController.createAppointment);
router.get('/', authorizeRoles('admin', 'doctor', 'receptionist', 'patient'), appointmentController.getAppointments);
router.get('/:id', authorizeRoles('admin', 'doctor', 'receptionist', 'patient'), appointmentController.getAppointmentById);
router.put('/:id', authorizeRoles('admin', 'doctor', 'receptionist'), validate(updateAppointmentSchema), appointmentController.updateAppointment);
router.delete('/:id', authorizeRoles('admin', 'doctor', 'receptionist'), appointmentController.cancelAppointment);

module.exports = router;
