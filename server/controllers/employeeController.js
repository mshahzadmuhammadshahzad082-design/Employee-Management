const { Employee, Department, User } = require('../models');

exports.createEmployee = async (req, res) => {
    try {
        if (req.user.role !== 'Admin') {
            return res.status(403).json({ success: false, error: 'Access denied: Only Admins can add employees' });
        }

        const { first_name, last_name, email, phone, designation, department_id, salary, join_date } = req.body;

        if (!first_name || !email) {
            return res.status(400).json({ success: false, error: 'First name and email are required' });
        }

        let profile_picture_url = null;
        if (req.file) {
            profile_picture_url = req.file.path.replace(/\\/g, '/'); // Fix windows paths
        }

        const employee = await Employee.create({
            first_name,
            last_name,
            email,
            phone,
            designation,
            department_id,
            salary,
            join_date,
            profile_picture_url
        });

        // Auto-link to User if email matches
        const user = await User.findOne({ where: { email } });
        if (user) {
            await employee.update({ user_id: user.id });
            await user.update({ employee_id: employee.id });
        }

        res.status(201).json({ success: true, data: employee });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, error: 'Server Error' });
    }
};

exports.getEmployees = async (req, res) => {
    try {
        const employees = await Employee.findAll({
            include: [
                { model: Department },
                { model: User }
            ]
        });
        res.status(200).json({ success: true, data: employees });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, error: 'Server Error' });
    }
};

exports.getEmployeeById = async (req, res) => {
    try {
        const employee = await Employee.findByPk(req.params.id, {
            include: [Department, User]
        });
        if (!employee) {
            return res.status(404).json({ success: false, error: 'Employee not found' });
        }
        res.status(200).json({ success: true, data: employee });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, error: 'Server Error' });
    }
};

exports.updateEmployee = async (req, res) => {
    try {
        if (req.user.role !== 'Admin') {
            return res.status(403).json({ success: false, error: 'Access denied: Only Admins can update employees' });
        }

        const employee = await Employee.findByPk(req.params.id);
        if (!employee) {
            return res.status(404).json({ success: false, error: 'Employee not found' });
        }

        const updateData = req.body;
        if (req.file) {
            updateData.profile_picture_url = req.file.path.replace(/\\/g, '/');
        }

        await employee.update(updateData);
        res.status(200).json({ success: true, data: employee });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, error: 'Server Error' });
    }
};

exports.deleteEmployee = async (req, res) => {
    try {
        if (req.user.role !== 'Admin') {
            return res.status(403).json({ success: false, error: 'Access denied: Only Admins can delete employees' });
        }

        const employee = await Employee.findByPk(req.params.id);
        if (!employee) {
            return res.status(404).json({ success: false, error: 'Employee not found' });
        }

        await employee.destroy();
        res.status(200).json({ success: true, data: {} });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, error: 'Server Error' });
    }
};
