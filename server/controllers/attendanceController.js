const { Attendance, Employee, User } = require('../models');
const { Op } = require('sequelize');

exports.checkIn = async (req, res) => {
    try {
        const { employee_id: body_employee_id, notes } = req.body;
        let employee_id = body_employee_id || req.user.employee_id;

        // Fallback: Find employee_id via user_id
        if (!employee_id) {
            const emp = await Employee.findOne({ where: { user_id: req.user.id } });
            if (emp) {
                employee_id = emp.id;
            }
        }

        if (!employee_id) {
            return res.status(400).json({
                success: false,
                error: 'Your account is not linked to an Employee profile. Please ask an Admin to link it.'
            });
        }

        // Validate if employee exists
        const employee = await Employee.findByPk(employee_id);
        if (!employee) {
            return res.status(404).json({ success: false, error: 'Employee not found' });
        }

        // Check if already checked in today
        const today = new Date().toISOString().split('T')[0];
        const existing = await Attendance.findOne({
            where: {
                employee_id,
                date: today
            }
        });

        if (existing) {
            return res.status(400).json({ success: false, error: 'Already checked in today' });
        }

        const checkInTime = new Date();
        // Simple late logic: if after 9:30 AM
        let status = 'Present';
        const hour = checkInTime.getHours();
        const minutes = checkInTime.getMinutes();
        if (hour > 9 || (hour === 9 && minutes > 30)) {
            status = 'Late';
        }

        const attendance = await Attendance.create({
            employee_id,
            date: today,
            check_in_time: checkInTime,
            status,
            notes
        });

        res.status(201).json({ success: true, data: attendance });
    } catch (error) {
        console.error('Check-In Error:', error);
        res.status(500).json({ success: false, error: error.message || 'Server Error' });
    }
};

exports.checkOut = async (req, res) => {
    try {
        const { employee_id: body_employee_id } = req.body;
        let employee_id = body_employee_id || req.user.employee_id;

        // Fallback: Find employee_id via user_id
        if (!employee_id) {
            const emp = await Employee.findOne({ where: { user_id: req.user.id } });
            if (emp) {
                employee_id = emp.id;
            }
        }

        if (!employee_id) {
            return res.status(400).json({
                success: false,
                error: 'Your account is not linked to an Employee profile. Please ask an Admin to link it.'
            });
        }

        const today = new Date().toISOString().split('T')[0];
        const attendance = await Attendance.findOne({
            where: {
                employee_id,
                date: today
            }
        });

        if (!attendance) {
            return res.status(400).json({ success: false, error: 'No check-in record found for today' });
        }

        if (attendance.check_out_time) {
            return res.status(400).json({ success: false, error: 'Already checked out' });
        }

        attendance.check_out_time = new Date();
        await attendance.save();

        res.status(200).json({ success: true, data: attendance });
    } catch (error) {
        console.error('Check-Out Error:', error);
        res.status(500).json({ success: false, error: error.message || 'Server Error' });
    }
};

exports.getAttendance = async (req, res) => {
    try {
        const attendance = await Attendance.findAll({
            include: [{ model: Employee, attributes: ['first_name', 'last_name', 'email'] }],
            order: [['date', 'DESC']]
        });
        res.status(200).json({ success: true, data: attendance });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, error: 'Server Error' });
    }
};

exports.getEmployeeAttendance = async (req, res) => {
    try {
        const attendance = await Attendance.findAll({
            where: { employee_id: req.params.employeeId },
            include: [{ model: Employee }],
            order: [['date', 'DESC']]
        });
        res.status(200).json({ success: true, data: attendance });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, error: 'Server Error' });
    }
};
