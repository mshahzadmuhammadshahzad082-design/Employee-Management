const { Department, Employee, User, sequelize } = require('../models');

exports.createDepartment = async (req, res) => {
    try {
        if (req.user.role !== 'Admin') {
            return res.status(403).json({ success: false, error: 'Access denied: Only Admins can create departments' });
        }

        const { name, description, manager_id } = req.body;

        if (!name || name.trim() === '') {
            return res.status(400).json({ success: false, error: 'Department name is required' });
        }

        const department = await Department.create({ name, description, manager_id });
        res.status(201).json({ success: true, data: department });
    } catch (error) {
        if (error.name === 'SequelizeUniqueConstraintError') {
            return res.status(400).json({ success: false, error: 'Department already exists' });
        }
        if (error.name === 'SequelizeValidationError') {
            return res.status(400).json({ success: false, error: error.errors[0].message });
        }
        console.error(error);
        res.status(500).json({ success: false, error: error.message || 'Server Error' });
    }
};

exports.getDepartments = async (req, res) => {
    try {
        const departments = await Department.findAll({
            attributes: {
                include: [
                    [sequelize.fn('COUNT', sequelize.col('Employees.id')), 'employeeCount'],
                    [sequelize.fn('SUM', sequelize.col('Employees.salary')), 'totalSalary']
                ]
            },
            include: [
                { model: User, as: 'manager', attributes: ['id', 'username', 'email'] },
                { model: Employee, attributes: [] }
            ],
            group: ['Department.id', 'manager.id']
        });
        res.status(200).json({ success: true, data: departments });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, error: 'Server Error' });
    }
};

exports.getDepartmentById = async (req, res) => {
    try {
        const department = await Department.findByPk(req.params.id, {
            include: [
                { model: User, as: 'manager', attributes: ['id', 'username'] },
                { model: Employee }
            ]
        });
        if (!department) {
            return res.status(404).json({ success: false, error: 'Department not found' });
        }
        res.status(200).json({ success: true, data: department });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, error: 'Server Error' });
    }
};

exports.updateDepartment = async (req, res) => {
    try {
        if (req.user.role !== 'Admin') {
            return res.status(403).json({ success: false, error: 'Access denied: Only Admins can update departments' });
        }

        const department = await Department.findByPk(req.params.id);
        if (!department) {
            return res.status(404).json({ success: false, error: 'Department not found' });
        }
        await department.update(req.body);
        res.status(200).json({ success: true, data: department });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, error: 'Server Error' });
    }
};

exports.deleteDepartment = async (req, res) => {
    try {
        if (req.user.role !== 'Admin') {
            return res.status(403).json({ success: false, error: 'Access denied: Only Admins can delete departments' });
        }

        const department = await Department.findByPk(req.params.id);
        if (!department) {
            return res.status(404).json({ success: false, error: 'Department not found' });
        }
        await department.destroy();
        res.status(200).json({ success: true, data: {} });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, error: 'Server Error' });
    }
};
