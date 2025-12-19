const sequelize = require('../config/database');
const User = require('./User');
const Department = require('./Department');
const Employee = require('./Employee');
const Attendance = require('./Attendance');
const Leave = require('./Leave');

const db = {
    sequelize,
    User,
    Department,
    Employee,
    Attendance,
    Leave
};

// Associations

// Department has one Manager (User)
Department.belongsTo(User, { as: 'manager', foreignKey: 'manager_id' });

// Department has many Employees
Department.hasMany(Employee, { foreignKey: 'department_id' });
Employee.belongsTo(Department, { foreignKey: 'department_id' });

// User (Login) <-> Employee (Profile)
User.hasOne(Employee, { foreignKey: 'user_id' });
Employee.belongsTo(User, { foreignKey: 'user_id' });

// Employee has many Attendance records
Employee.hasMany(Attendance, { foreignKey: 'employee_id' });
Attendance.belongsTo(Employee, { foreignKey: 'employee_id' });

// Employee has many Leave records
Employee.hasMany(Leave, { foreignKey: 'employee_id' });
Leave.belongsTo(Employee, { foreignKey: 'employee_id' });

// Leave approved by User
Leave.belongsTo(User, { as: 'approver', foreignKey: 'approved_by' });

module.exports = db;
