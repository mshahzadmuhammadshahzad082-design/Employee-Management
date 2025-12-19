const { Leave, Employee, User } = require('../models');

exports.applyLeave = async (req, res) => {
    try {
        const { employee_id: body_employee_id, leave_type, start_date, end_date, reason } = req.body;
        let employee_id = body_employee_id || req.user.employee_id;

        // If employee_id is still missing, try to find it via user_id
        if (!employee_id) {
            const emp = await Employee.findOne({ where: { user_id: req.user.id } });
            if (emp) {
                employee_id = emp.id;
            }
        }

        if (!employee_id) {
            return res.status(400).json({
                success: false,
                error: 'Your account is not yet linked to an Employee record. Please ask an Admin to add you as an Employee.'
            });
        }

        if (new Date(start_date) > new Date(end_date)) {
            return res.status(400).json({ success: false, error: 'End date cannot be before start date' });
        }

        const leave = await Leave.create({
            employee_id,
            leave_type,
            start_date,
            end_date,
            reason,
            status: 'Pending'
        });

        res.status(201).json({ success: true, data: leave });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, error: 'Server Error' });
    }
};

exports.getLeaves = async (req, res) => {
    try {
        const { status } = req.query;
        const where = {};
        if (status) where.status = status;

        const leaves = await Leave.findAll({
            where,
            include: [
                { model: Employee, attributes: ['first_name', 'last_name', 'designation'] },
                { model: User, as: 'approver', attributes: ['username'] }
            ]
        });
        res.status(200).json({ success: true, data: leaves });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, error: 'Server Error' });
    }
};

exports.updateLeaveStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body; // Approved or Rejected
        const userId = req.user.id; // From middleware

        const leave = await Leave.findByPk(id);
        if (!leave) {
            return res.status(404).json({ success: false, error: 'Leave request not found' });
        }

        leave.status = status;
        leave.approved_by = userId;
        await leave.save();

        res.status(200).json({ success: true, data: leave });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, error: 'Server Error' });
    }
};
