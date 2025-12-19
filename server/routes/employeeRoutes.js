const express = require('express');
const router = express.Router();
const { createEmployee, getEmployees, getEmployeeById, updateEmployee, deleteEmployee } = require('../controllers/employeeController');
const { verifyToken, roleMiddleware } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

// Protected routes
router.use(verifyToken);

router.post('/', roleMiddleware(['Admin']), upload.single('image'), createEmployee);
router.get('/', getEmployees);
router.get('/:id', getEmployeeById);
router.put('/:id', roleMiddleware(['Admin']), upload.single('image'), updateEmployee);
router.delete('/:id', roleMiddleware(['Admin']), deleteEmployee);

module.exports = router;
