const express = require('express');
const router = express.Router();
const { createDepartment, getDepartments, getDepartmentById, updateDepartment, deleteDepartment } = require('../controllers/departmentController');
const { verifyToken, roleMiddleware } = require('../middleware/authMiddleware');

router.use(verifyToken);

router.post('/', roleMiddleware(['Admin']), createDepartment);
router.get('/', getDepartments);
router.get('/:id', getDepartmentById);
router.put('/:id', roleMiddleware(['Admin']), updateDepartment);
router.delete('/:id', roleMiddleware(['Admin']), deleteDepartment);

module.exports = router;
