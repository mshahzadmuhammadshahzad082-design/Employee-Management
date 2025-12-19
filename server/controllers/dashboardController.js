const { Employee, Department, Leave, Attendance } = require('../models');

exports.getSummary = async (req, res) => {
    try {
        const totalEmployees = await Employee.count();
        const totalDepartments = await Department.count();
        const pendingLeaves = await Leave.count({ where: { status: 'Pending' } });

        // Calculate attendance for today
        const today = new Date().toISOString().split('T')[0];
        const employeesPresent = await Attendance.count({ where: { date: today, status: 'Present' } });

        res.status(200).json({
            success: true,
            data: {
                totalEmployees,
                totalDepartments,
                pendingLeaves,
                employeesPresent
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, error: 'Server Error' });
    }
};
