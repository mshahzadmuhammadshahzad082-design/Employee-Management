const { User } = require('../models');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

exports.register = async (req, res) => {
    try {
        const { username, email, password, role } = req.body;

        // Check if user exists
        const existingUser = await User.findOne({ where: { email } });
        if (existingUser) {
            return res.status(400).json({ success: false, error: 'Email already exists' });
        }

        // Create user
        const user = await User.create({
            username,
            email,
            password,
            role: role || 'Employee' // Default to Employee if not specified
        });

        const { Employee } = require('../models');
        // Auto-link to Employee if email matches, or create skeleton if it is an Employee/Manager role
        let employee = await Employee.findOne({ where: { email } });

        if (!employee && (user.role === 'Employee' || user.role === 'Manager')) {
            employee = await Employee.create({
                first_name: username,
                last_name: '(Member)',
                email: email,
                designation: user.role === 'Manager' ? 'Manager' : 'Staff',
                join_date: new Date().toISOString().split('T')[0],
                user_id: user.id
            });
        }

        if (employee) {
            await employee.update({ user_id: user.id });
            await user.update({ employee_id: employee.id });
        }

        const token = jwt.sign({ id: user.id, role: user.role, employee_id: user.employee_id }, process.env.JWT_SECRET, {
            expiresIn: '1d'
        });

        res.status(201).json({
            success: true,
            token,
            user: {
                id: user.id,
                username: user.username,
                email: user.email,
                role: user.role
            }
        });
    } catch (error) {
        console.error('Registration Error:', error);
        res.status(500).json({ success: false, error: 'Server Error' });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Check for user
        const user = await User.findOne({ where: { email } });
        if (!user) {
            return res.status(401).json({ success: false, error: 'Invalid credentials' });
        }

        // Check password
        const isMatch = await user.validPassword(password);
        if (!isMatch) {
            return res.status(401).json({ success: false, error: 'Invalid credentials' });
        }

        // Create token
        const token = jwt.sign(
            { id: user.id, role: user.role, employee_id: user.employee_id },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );

        res.status(200).json({
            success: true,
            token,
            user: {
                id: user.id,
                username: user.username,
                email: user.email,
                role: user.role
            }
        });
    } catch (error) {
        console.error('Login Error:', error);
        res.status(500).json({ success: false, error: 'Server Error' });
    }
};

exports.verifyUser = async (req, res) => {
    try {
        const user = await User.findByPk(req.user.id, {
            attributes: { exclude: ['password'] }
        });
        res.status(200).json({ success: true, user });
    } catch (error) {
        console.error('Verify User Error:', error);
        res.status(500).json({ success: false, error: 'Server Error' });
    }
};
