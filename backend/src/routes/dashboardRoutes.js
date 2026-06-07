const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboardController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

router.use(protect);
router.get('/', authorizeRoles('admin', 'doctor', 'receptionist'), dashboardController.getDashboardStats);

module.exports = router;
