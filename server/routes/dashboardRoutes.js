const express = require('express');
const router = express.Router();
const { getSummary } = require('../controllers/dashboardController');
const { verifyToken, roleMiddleware } = require('../middleware/authMiddleware');

router.use(verifyToken);
// Allow all authenticated users to see dashboard, or restrict? Let's allow all for now but maybe limit data.
router.get('/summary', getSummary);

module.exports = router;
