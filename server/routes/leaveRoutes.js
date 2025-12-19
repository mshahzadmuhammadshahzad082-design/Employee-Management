const express = require('express');
const router = express.Router();
const { applyLeave, getLeaves, updateLeaveStatus } = require('../controllers/leaveController');
const { verifyToken, roleMiddleware } = require('../middleware/authMiddleware');

router.use(verifyToken);

router.post('/apply', applyLeave);
router.get('/', getLeaves);
router.put('/:id/status', roleMiddleware(['Admin', 'Manager']), updateLeaveStatus);

module.exports = router;
