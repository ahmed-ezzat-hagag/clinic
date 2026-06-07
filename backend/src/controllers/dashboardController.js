const asyncHandler = require('../middleware/asyncHandler');
const dashboardService = require('../services/dashboardService');

exports.getDashboardStats = asyncHandler(async (req, res) => {
  const stats = await dashboardService.getStats();
  res.json(stats);
});
