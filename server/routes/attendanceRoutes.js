const express = require('express');
const router = express.Router();
const { checkIn, checkOut, getAttendance, getEmployeeAttendance } = require('../controllers/attendanceController');
const { verifyToken, roleMiddleware } = require('../middleware/authMiddleware');

router.use(verifyToken);

router.post('/check-in', checkIn);
router.post('/check-out', checkOut);
router.get('/', roleMiddleware(['Admin', 'Manager', 'Employee']), getAttendance);
router.get('/employee/:employeeId', getEmployeeAttendance);

module.exports = router;
